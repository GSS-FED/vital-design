// Checks a rendered page against the Vital Design contract in the browser:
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
  reason: 'not-in-contract' | 'discouraged';
};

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
 */
export function checkAttributes(
  root: ParentNode,
  contract: Contract,
): { checked: number; issues: AttributeIssue[] } {
  let checked = 0;
  const issues: AttributeIssue[] = [];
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
