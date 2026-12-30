import { expect, test } from 'vitest';
import {
  RULES_REPO,
  countOpenItems,
  listRuleFiles,
  normalizeRepoUrl,
  ruleBlobPath,
} from '../scripts/rules-index';

test('counts warning lines that are still open', () => {
  const markdown = [
    '設計與程式碼不同的項目列在 Notion「差異待確認表」。',
    '⚠️ 待前端討論：token 命名要不要統一。',
    '## 待確認',
    '目前沒有待確認項目。',
    '⚠️ 待確認項目（字重）列在差異待確認表。',
    '⚠️ 已決議，見 Figma「Claude 待確認統整」。',
    'two-level: 雙層分群樣式待設計補稿',
    '⚠️ 目前沒有待確認項目，維持現況。',
    '# 響應式 — 草案',
    '和其他規則檔不一致的地方標 ⚠️，列在最後「待確認」。',
    '本檔標 ⚠️ 的項目暫不決定。標 ⚠️ 的是原草案不同、待設計決定的地方。',
  ].join('\n');
  expect(countOpenItems(markdown)).toBe(2);
});

test('normalizes the rules repo remote', () => {
  expect(normalizeRepoUrl(`${RULES_REPO}.git`)).toBe(RULES_REPO);
  expect(
    normalizeRepoUrl(
      'git@git.gss.com.tw:FED/vittal-design-rules.git',
    ),
  ).toBe(RULES_REPO);
  expect(
    normalizeRepoUrl(
      'ssh://git@git.gss.com.tw/FED/vittal-design-rules.git',
    ),
  ).toBe(RULES_REPO);
});

test('counts 待工程確認 as still open', () => {
  const markdown = [
    '⚠️ 待工程確認：紅色按鈕要叫 alarm 還是 danger。',
    '工程確認並改好之前，照現有名稱寫。',
  ].join('\n');
  expect(countOpenItems(markdown)).toBe(1);
});

test('lists rule files through symlink targets', () => {
  const tree = [
    'README.md',
    'components',
    'patterns',
    'tokens.md',
    'content.md',
    'skills/vittal-design-rules/references/tokens.md',
    'skills/vittal-design-rules/references/content.md',
    'skills/vittal-design-rules/references/core.md',
    'skills/vittal-design-rules/references/components/button.md',
    'skills/vittal-design-rules/references/components/api-pitfalls.md',
    'skills/vittal-design-rules/references/components/gaps.md',
    'skills/vittal-design-rules/references/patterns/list-page.md',
    'skills/vittal-design-rules/scripts/doctor-pack.mjs',
  ];
  expect(listRuleFiles(tree)).toEqual([
    'components/button.md',
    'content.md',
    'patterns/list-page.md',
    'tokens.md',
  ]);
});

test('still lists rule files stored at the public path', () => {
  expect(
    listRuleFiles([
      'components/button.md',
      'components/gaps.md',
      'patterns/list-page.md',
      'tokens.md',
      'engineering.md',
    ]),
  ).toEqual([
    'components/button.md',
    'patterns/list-page.md',
    'tokens.md',
  ]);
});

test('reads a symlinked rule from its blob path', () => {
  const tree = [
    'skills/vittal-design-rules/references/components/button.md',
  ];
  expect(ruleBlobPath('components/button.md', tree)).toBe(
    'skills/vittal-design-rules/references/components/button.md',
  );
  expect(
    ruleBlobPath('components/button.md', ['components/button.md']),
  ).toBe('components/button.md');
});
