// Checks a rendered page against the Vital UI contract in the browser:
// - slotStyles() and diffSlotStyles() compare the computed styles of every
//   contract part between two renderings (one runtime against another);
// - checkAttributes() checks that every VD data-* value is one support.yaml
//   allows.
// Pass the contract in from support.yaml; this module doesn't read files.

/** The computed style properties compared for each part. */
export const STYLE_PROPERTIES = [
  'display',
  'width',
  'marginTop',
  'height',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'gap',
  'borderTopWidth',
  'borderTopColor',
  'borderBottomWidth',
  'borderBottomColor',
  'borderTopLeftRadius',
  'backgroundColor',
  'backgroundImage',
  'color',
  'fontSize',
  'lineHeight',
  'fontWeight',
  'boxShadow',
  'transform',
  'opacity',
] as const;

export type ContractAttribute = {
  on: string;
  values: string[];
  discouraged?: string[];
  default?: string;
};

export type ContractComponent = {
  slots: string[];
  attributes?: Record<string, ContractAttribute>;
};

/** `components` from support.yaml. */
export type Contract = Record<string, ContractComponent>;

/** Styles of each part, keyed by `slot · label #n`. */
export type SlotStyles = Record<string, Record<string, string>>;

export type StyleDifference = {
  part: string;
  property: string;
  expected?: string;
  actual?: string;
};

export type AttributeIssue = {
  component: string;
  slot: string;
  attribute: string;
  value: string;
  /**
   * not-in-contract / discouraged: a value support.yaml doesn't allow.
   * unknown-slot / unknown-attribute (strict only): a data-slot value no
   * component lists, or a data-* name that is neither in the contract nor
   * one @ui-sdk writes; usually a typo.
   */
  reason:
    | 'not-in-contract'
    | 'discouraged'
    | 'unknown-slot'
    | 'unknown-attribute';
};

/**
 * The data-* attributes @ui-sdk/core writes on its parts (state such as
 * data-open, data-checked). Strict checks allow them on any part. Taken from
 * @ui-sdk/core's dist; test/verify.node.test.ts fails when an upgrade
 * changes them.
 */
export const UI_SDK_ATTRIBUTES: readonly string[] = [
  'data-activation-direction',
  'data-active',
  'data-agent-confirm',
  'data-agent-hidden',
  'data-agent-secret',
  'data-align',
  'data-area-thumb',
  'data-arrow-clamped',
  'data-at-bound',
  'data-at-end',
  'data-at-start',
  'data-at-x-end',
  'data-at-x-start',
  'data-at-y-end',
  'data-at-y-start',
  'data-branch',
  'data-busy',
  'data-capslock',
  'data-channel',
  'data-checked',
  'data-closed',
  'data-collapsed',
  'data-color-scheme',
  'data-complete',
  'data-current',
  'data-destructive',
  'data-direction',
  'data-disabled',
  'data-drag-accept',
  'data-drag-count',
  'data-drag-preview',
  'data-drag-reject',
  'data-dragging',
  'data-drawing',
  'data-driver',
  'data-empty',
  'data-ending-style',
  'data-error',
  'data-expanded',
  'data-failed',
  'data-fake-caret',
  'data-filled',
  'data-findable-layer',
  'data-first',
  'data-focused',
  'data-front',
  'data-full',
  'data-has-icon',
  'data-has-icons',
  'data-held',
  'data-highlighted',
  'data-holding',
  'data-hovering',
  'data-in-view',
  'data-indeterminate',
  'data-index',
  'data-instant',
  'data-interactive',
  'data-invalid',
  'data-keyboard',
  'data-last',
  'data-level',
  'data-loading',
  'data-loading-status',
  'data-matched',
  'data-mirror',
  'data-modality',
  'data-mode',
  'data-motion',
  'data-moving',
  'data-nested',
  'data-nested-open',
  'data-open',
  'data-orientation',
  'data-out-of-gamut',
  'data-outside',
  'data-overflow-x',
  'data-overflow-y',
  'data-partial',
  'data-paused',
  'data-pending',
  'data-placeholder',
  'data-playing',
  'data-position',
  'data-presentation',
  'data-pressed',
  'data-preview',
  'data-progressing',
  'data-range-edge',
  'data-range-end',
  'data-range-middle',
  'data-range-start',
  'data-readonly',
  'data-required',
  'data-resize-handle',
  'data-resizing',
  'data-review-loc',
  'data-scroll-guard',
  'data-scrolling',
  'data-scrubbing',
  'data-selected',
  'data-shape',
  'data-side',
  'data-snap-point',
  'data-span-edge',
  'data-span-id',
  'data-starting-style',
  'data-sticking',
  'data-swipe',
  'data-swipe-direction',
  'data-swiping',
  'data-today',
  'data-token-id',
  'data-token-index',
  'data-token-type',
  'data-trigger',
  'data-type',
  'data-ui-sdk-announcer',
  'data-ui-sdk-testing',
  'data-ui-sentinel',
  'data-unavailable',
  'data-unchecked',
  'data-unresolved',
  'data-unsupported',
  'data-upcoming',
  'data-valid',
  'data-value',
  'data-viewport-origin',
  'data-visible',
];

/**
 * Every slot name the contract styles, mapped to the components that list
 * it (a few, such as `input` and `choice`, belong to more than one).
 */
export function contractSlots(
  contract: Contract,
): Map<string, string[]> {
  const slots = new Map<string, string[]>();
  for (const [component, { slots: names }] of Object.entries(
    contract,
  ))
    for (const slot of names)
      slots.set(slot, [...(slots.get(slot) ?? []), component]);
  return slots;
}

const isVisible = (el: Element) =>
  el.checkVisibility ? el.checkVisibility() : true;

/**
 * Visible contract parts in `root`, each with a key that stays the same
 * across runtimes: the slot, its label (aria-label or rendered text) and its position
 * among parts with the same slot and label. Keying by label rather than
 * document order keeps portaled overlays comparable with inline ones.
 */
export function contractParts(
  root: ParentNode,
  slots: ReadonlyMap<string, unknown>,
): [key: string, element: Element][] {
  const seen = new Map<string, number>();
  const parts: [string, Element][] = [];
  for (const el of root.querySelectorAll('[data-slot]')) {
    const slot = el.getAttribute('data-slot')!;
    if (!slots.has(slot) || !isVisible(el)) continue;
    // innerText, not textContent: only rendered text counts, so hidden
    // form fields and closed popups don't change the label.
    const label = (
      el.getAttribute('aria-label') ??
      (el as HTMLElement).innerText ??
      ''
    )
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 40);
    const base = label ? `${slot} · ${label}` : slot;
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    parts.push([n ? `${base} #${n + 1}` : base, el]);
  }
  return parts;
}

export function slotStyles(
  root: ParentNode,
  slots: ReadonlyMap<string, unknown>,
): SlotStyles {
  return Object.fromEntries(
    contractParts(root, slots).map(([key, el]) => {
      // The element's own window, so this also works across same-origin iframes.
      const style =
        el.ownerDocument.defaultView!.getComputedStyle(el);
      return [
        key,
        Object.fromEntries(
          STYLE_PROPERTIES.map((property) => [
            property,
            style[property],
          ]),
        ),
      ];
    }),
  );
}

/**
 * Equal, or equal apart from sub-pixel rounding: text measured in different
 * DOM trees can land a few thousandths of a pixel apart.
 */
function sameValue(a: string, b: string): boolean {
  if (a === b) return true;
  // Only pixel lengths get the tolerance; colors and opacity must match.
  const px = /-?\d+(?:\.\d+)?px/g;
  if (a.replace(px, '#') !== b.replace(px, '#')) return false;
  const as = a.match(px) ?? [];
  const bs = b.match(px) ?? [];
  return as.every(
    (n, i) => Math.abs(parseFloat(n) - parseFloat(bs[i])) <= 0.05,
  );
}

/** Parts missing on either side, then properties that differ (beyond sub-pixel rounding). */
export function diffSlotStyles(
  reference: SlotStyles,
  other: SlotStyles,
): StyleDifference[] {
  const differences: StyleDifference[] = [];
  for (const part of new Set([
    ...Object.keys(reference),
    ...Object.keys(other),
  ])) {
    const a = reference[part];
    const b = other[part];
    if (!a || !b) {
      differences.push({ part, property: a ? 'missing' : 'extra' });
      continue;
    }
    for (const property of STYLE_PROPERTIES)
      if (!sameValue(a[property], b[property]))
        differences.push({
          part,
          property,
          expected: a[property],
          actual: b[property],
        });
  }
  return differences;
}

/**
 * Checks the VD data-* attributes on every contract part: their values must
 * be listed in support.yaml (or be the default) and not discouraged. State
 * attributes such as data-checked come from the runtime and aren't checked.
 *
 * `strict`, for markup written by hand (plain HTML, an agent's page): also
 * reports data-slot values no component lists and data-* names that are
 * neither in the contract nor written by @ui-sdk, such as `data-varient`.
 * Leave it off for pages rendered by @ui-sdk, whose own parts (like a
 * popup's viewport) aren't in the contract.
 */
export function checkAttributes(
  root: ParentNode,
  contract: Contract,
  { strict = false }: { strict?: boolean } = {},
): { checked: number; issues: AttributeIssue[] } {
  let checked = 0;
  const issues: AttributeIssue[] = [];
  if (strict) issues.push(...unknownNames(root, contract));
  for (const [component, { attributes = {} }] of Object.entries(
    contract,
  )) {
    for (const [attribute, rule] of Object.entries(attributes)) {
      if (!attribute.startsWith('data-')) continue;
      for (const el of root.querySelectorAll(
        `[data-slot="${rule.on}"][${attribute}]`,
      )) {
        const value = el.getAttribute(attribute)!;
        checked += 1;
        const reason = rule.discouraged?.includes(value)
          ? 'discouraged'
          : rule.values.includes(value) ||
              // Defaults are written as prose ("md (40px)"); the value is its first word.
              value === rule.default?.split(/[\s,(]/)[0]
            ? null
            : 'not-in-contract';
        if (reason)
          issues.push({
            component,
            slot: rule.on,
            attribute,
            value,
            reason,
          });
      }
    }
  }
  return { checked, issues };
}

/** Strict checks: data-slot values and data-* names nobody declares. */
function unknownNames(
  root: ParentNode,
  contract: Contract,
): AttributeIssue[] {
  const slots = contractSlots(contract);
  const known = new Set([
    'data-slot',
    // foundation.icons: how an icon sits in a Button and the like.
    'data-icon',
    ...UI_SDK_ATTRIBUTES,
    ...Object.values(contract).flatMap(({ attributes = {} }) =>
      Object.keys(attributes),
    ),
  ]);
  const issues: AttributeIssue[] = [];
  for (const el of root.querySelectorAll('[data-slot]')) {
    const slot = el.getAttribute('data-slot')!;
    const component = slots.get(slot)?.[0] ?? '';
    if (!slots.has(slot))
      issues.push({
        component,
        slot,
        attribute: 'data-slot',
        value: slot,
        reason: 'unknown-slot',
      });
    for (const { name, value } of el.attributes)
      if (name.startsWith('data-') && !known.has(name))
        issues.push({
          component,
          slot,
          attribute: name,
          value,
          reason: 'unknown-attribute',
        });
  }
  return issues;
}

/**
 * The slots and data-* values of one component that `root` never shows:
 * `slot` for a missing part, `slot[attribute="value"]` for a missing value.
 * Defaults are left out: they are written by leaving the attribute off.
 */
export function uncovered(
  root: ParentNode,
  { slots, attributes = {} }: ContractComponent,
): string[] {
  const missing = slots.filter(
    (slot) => !root.querySelector(`[data-slot="${slot}"]`),
  );
  for (const [attribute, rule] of Object.entries(attributes)) {
    if (!attribute.startsWith('data-')) continue;
    for (const value of rule.values) {
      const part = `${rule.on}[${attribute}="${value}"]`;
      if (
        !root.querySelector(
          `[data-slot="${rule.on}"][${attribute}="${CSS.escape(value)}"]`,
        )
      )
        missing.push(part);
    }
  }
  return missing;
}
