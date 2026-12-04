import { expect, test } from 'vitest';
import {
  RULES_REPO,
  countOpenItems,
  normalizeRepoUrl,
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
      'git@git.gss.com.tw:wendy_lee/vittal-design-rules.git',
    ),
  ).toBe(RULES_REPO);
  expect(
    normalizeRepoUrl(
      'ssh://git@git.gss.com.tw/wendy_lee/vittal-design-rules.git',
    ),
  ).toBe(RULES_REPO);
});
