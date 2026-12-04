import type { SlotStyles } from '../src/verify';

/**
 * One line per part, for the style snapshots in __snapshots__/. Width is left
 * out: text widths depend on the fonts the machine has, while heights,
 * spacing and colors come from the contract.
 */
export const snapshotOf = (styles: SlotStyles) =>
  Object.entries(styles)
    .map(
      ([part, props]) =>
        `${part}\n  ${Object.entries(props)
          .filter(([property]) => property !== 'width')
          .map(([property, value]) => `${property}: ${value}`)
          .join('; ')}`,
    )
    .join('\n') + '\n';
