const STYLE_PROPERTIES = [
  "display",
  "width",
  "marginTop",
  "height",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "gap",
  "borderTopWidth",
  "borderTopColor",
  "borderBottomWidth",
  "borderBottomColor",
  "borderTopLeftRadius",
  "backgroundColor",
  "backgroundImage",
  "color",
  "fontSize",
  "lineHeight",
  "fontWeight",
  "boxShadow",
  "transform",
  "opacity"
];
const UI_SDK_ATTRIBUTES = [
  "data-activation-direction",
  "data-active",
  "data-agent-confirm",
  "data-agent-hidden",
  "data-agent-secret",
  "data-align",
  "data-area-thumb",
  "data-arrow-clamped",
  "data-at-bound",
  "data-at-end",
  "data-at-start",
  "data-at-x-end",
  "data-at-x-start",
  "data-at-y-end",
  "data-at-y-start",
  "data-branch",
  "data-busy",
  "data-capslock",
  "data-channel",
  "data-checked",
  "data-closed",
  "data-collapsed",
  "data-color-scheme",
  "data-complete",
  "data-current",
  "data-destructive",
  "data-direction",
  "data-disabled",
  "data-drag-accept",
  "data-drag-count",
  "data-drag-preview",
  "data-drag-reject",
  "data-dragging",
  "data-drawing",
  "data-driver",
  "data-empty",
  "data-ending-style",
  "data-error",
  "data-expanded",
  "data-failed",
  "data-fake-caret",
  "data-filled",
  "data-findable-layer",
  "data-first",
  "data-focused",
  "data-front",
  "data-full",
  "data-has-icon",
  "data-has-icons",
  "data-held",
  "data-highlighted",
  "data-holding",
  "data-hovering",
  "data-in-view",
  "data-indeterminate",
  "data-index",
  "data-instant",
  "data-interactive",
  "data-invalid",
  "data-keyboard",
  "data-last",
  "data-level",
  "data-loading",
  "data-loading-status",
  "data-matched",
  "data-mirror",
  "data-modality",
  "data-mode",
  "data-motion",
  "data-moving",
  "data-nested",
  "data-nested-open",
  "data-open",
  "data-orientation",
  "data-out-of-gamut",
  "data-outside",
  "data-overflow-x",
  "data-overflow-y",
  "data-partial",
  "data-paused",
  "data-pending",
  "data-placeholder",
  "data-playing",
  "data-position",
  "data-presentation",
  "data-pressed",
  "data-preview",
  "data-progressing",
  "data-range-edge",
  "data-range-end",
  "data-range-middle",
  "data-range-start",
  "data-readonly",
  "data-required",
  "data-resize-handle",
  "data-resizing",
  "data-review-loc",
  "data-scroll-guard",
  "data-scrolling",
  "data-scrubbing",
  "data-selected",
  "data-shape",
  "data-side",
  "data-snap-point",
  "data-span-edge",
  "data-span-id",
  "data-starting-style",
  "data-sticking",
  "data-swipe",
  "data-swipe-direction",
  "data-swiping",
  "data-today",
  "data-token-id",
  "data-token-index",
  "data-token-type",
  "data-trigger",
  "data-type",
  "data-ui-sdk-announcer",
  "data-ui-sdk-testing",
  "data-ui-sentinel",
  "data-unavailable",
  "data-unchecked",
  "data-unresolved",
  "data-unsupported",
  "data-upcoming",
  "data-valid",
  "data-value",
  "data-viewport-origin",
  "data-visible"
];
function contractSlots(contract) {
  const slots = /* @__PURE__ */ new Map();
  for (const [component, { slots: names }] of Object.entries(
    contract
  ))
    for (const slot of names)
      slots.set(slot, [...slots.get(slot) ?? [], component]);
  return slots;
}
const isVisible = (el) => el.checkVisibility ? el.checkVisibility() : true;
function contractParts(root, slots) {
  const seen = /* @__PURE__ */ new Map();
  const parts = [];
  for (const el of root.querySelectorAll("[data-slot]")) {
    const slot = el.getAttribute("data-slot");
    if (!slots.has(slot) || !isVisible(el)) continue;
    const label = (el.getAttribute("aria-label") ?? el.innerText ?? "").replace(/\s+/g, " ").trim().slice(0, 40);
    const base = label ? `${slot} · ${label}` : slot;
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    parts.push([n ? `${base} #${n + 1}` : base, el]);
  }
  return parts;
}
function slotStyles(root, slots) {
  return Object.fromEntries(
    contractParts(root, slots).map(([key, el]) => {
      const style = el.ownerDocument.defaultView.getComputedStyle(el);
      return [
        key,
        Object.fromEntries(
          STYLE_PROPERTIES.map((property) => [
            property,
            style[property]
          ])
        )
      ];
    })
  );
}
function sameValue(a, b) {
  if (a === b) return true;
  const px = /-?\d+(?:\.\d+)?px/g;
  if (a.replace(px, "#") !== b.replace(px, "#")) return false;
  const as = a.match(px) ?? [];
  const bs = b.match(px) ?? [];
  return as.every(
    (n, i) => Math.abs(parseFloat(n) - parseFloat(bs[i])) <= 0.05
  );
}
function diffSlotStyles(reference, other) {
  const differences = [];
  for (const part of /* @__PURE__ */ new Set([
    ...Object.keys(reference),
    ...Object.keys(other)
  ])) {
    const a = reference[part];
    const b = other[part];
    if (!a || !b) {
      differences.push({ part, property: a ? "missing" : "extra" });
      continue;
    }
    for (const property of STYLE_PROPERTIES)
      if (!sameValue(a[property], b[property]))
        differences.push({
          part,
          property,
          expected: a[property],
          actual: b[property]
        });
  }
  return differences;
}
function checkAttributes(root, contract, { strict = false } = {}) {
  let checked = 0;
  const issues = [];
  if (strict) issues.push(...unknownNames(root, contract));
  for (const [component, { attributes = {} }] of Object.entries(
    contract
  )) {
    for (const [attribute, rule] of Object.entries(attributes)) {
      if (!attribute.startsWith("data-")) continue;
      for (const el of root.querySelectorAll(
        `[data-slot="${rule.on}"][${attribute}]`
      )) {
        const value = el.getAttribute(attribute);
        checked += 1;
        const reason = rule.discouraged?.includes(value) ? "discouraged" : rule.values.includes(value) || // Defaults are written as prose ("md (40px)"); the value is its first word.
        value === rule.default?.split(/[\s,(]/)[0] ? null : "not-in-contract";
        if (reason)
          issues.push({
            component,
            slot: rule.on,
            attribute,
            value,
            reason
          });
      }
    }
  }
  return { checked, issues };
}
function unknownNames(root, contract) {
  const slots = contractSlots(contract);
  const known = /* @__PURE__ */ new Set([
    "data-slot",
    // foundation.icons: how an icon sits in a Button and the like.
    "data-icon",
    ...UI_SDK_ATTRIBUTES,
    ...Object.values(contract).flatMap(
      ({ attributes = {} }) => Object.keys(attributes)
    )
  ]);
  const issues = [];
  for (const el of root.querySelectorAll("[data-slot]")) {
    const slot = el.getAttribute("data-slot");
    const component = slots.get(slot)?.[0] ?? "";
    if (!slots.has(slot))
      issues.push({
        component,
        slot,
        attribute: "data-slot",
        value: slot,
        reason: "unknown-slot"
      });
    for (const { name, value } of el.attributes)
      if (name.startsWith("data-") && !known.has(name))
        issues.push({
          component,
          slot,
          attribute: name,
          value,
          reason: "unknown-attribute"
        });
  }
  return issues;
}
function uncovered(root, { slots, attributes = {} }) {
  const missing = slots.filter(
    (slot) => !root.querySelector(`[data-slot="${slot}"]`)
  );
  for (const [attribute, rule] of Object.entries(attributes)) {
    if (!attribute.startsWith("data-")) continue;
    for (const value of rule.values) {
      const part = `${rule.on}[${attribute}="${value}"]`;
      if (!root.querySelector(
        `[data-slot="${rule.on}"][${attribute}="${CSS.escape(value)}"]`
      ))
        missing.push(part);
    }
  }
  return missing;
}
export {
  STYLE_PROPERTIES,
  UI_SDK_ATTRIBUTES,
  checkAttributes,
  contractParts,
  contractSlots,
  diffSlotStyles,
  slotStyles,
  uncovered
};
