import { contractComponents } from './__data__';

export const contractTableLabels = {
  en: {
    columns: ['Component', 'Behavior from', 'Figma'],
    markupOnly: 'Markup only',
    figma: { matched: 'Matched', partial: 'Partial', none: 'None' },
  },
  'zh-tw': {
    columns: ['元件', '行為來源', 'Figma'],
    markupOnly: '只有 markup',
    figma: { matched: '已對齊', partial: '部分', none: '無' },
  },
} as const;

/** The table rows as text, shared with the page's Markdown (lib/markdown.ts). */
export function contractTableRows(
  locale: keyof typeof contractTableLabels,
) {
  const labels = contractTableLabels[locale];
  return contractComponents.map(({ name, behavior, figma }) => ({
    name,
    behavior,
    behaviorText: behavior ?? labels.markupOnly,
    figma: labels.figma[figma],
  }));
}

/** Every component in support.yaml, where its behavior comes from, and how far it follows Figma. */
export function ContractTable({
  locale = 'en',
}: {
  locale?: keyof typeof contractTableLabels;
}) {
  return (
    <div className="overflow-x-auto overscroll-x-contain">
      <table>
        <thead>
          <tr>
            {contractTableLabels[locale].columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {contractTableRows(locale).map(
            ({ name, behavior, behaviorText, figma }) => (
              <tr key={name}>
                <td>{name}</td>
                <td>
                  {behavior ? <code>{behavior}</code> : behaviorText}
                </td>
                <td>{figma}</td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}
