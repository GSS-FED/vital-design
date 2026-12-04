// Shared by sync-rules.ts. The rules repo marks an open question with a
// warning line. Counting every occurrence of 待確認 also counts document
// names ("差異待確認表") and lines that say the question is closed.

export const RULES_REPO =
  'https://git.gss.com.tw/wendy_lee/vittal-design-rules';

const DOC_NAME = /差異待確認表|待確認統整/g;
const STILL_OPEN = /待定|待確認|待設計|待前端|草案/;
// "標 ⚠️" talks about the mark. A flag is a warning mark that is not that phrase.
const flagPattern = () => /(?<!標\s?)⚠️/g;

/** https URL of a Git remote, so https and git@ checkouts compare equal. */
export function normalizeRepoUrl(url: string): string {
  const trimmed = url.trim().replace(/\.git$/, '');
  const scp = /^git@([^:]+):(.+)$/.exec(trimmed);
  if (scp) return `https://${scp[1]}/${scp[2]}`;
  const ssh = /^ssh:\/\/git@([^/]+)\/(.+)$/.exec(trimmed);
  if (ssh) return `https://${ssh[1]}/${ssh[2]}`;
  return trimmed.replace(/\/$/, '');
}

/**
 * Lines a rule file still marks as not decided. A line counts when a warning
 * mark is followed by 待定, 待確認, 待設計, 待前端 or 草案. Document names and
 * a line that says 沒有待確認 do not count, and neither does a sentence that
 * only mentions the mark ("標 ⚠️").
 */
export function countOpenItems(markdown: string): number {
  let count = 0;
  for (const line of markdown.split('\n')) {
    if (line.includes('沒有待確認')) continue;
    const flags = [...line.matchAll(flagPattern())];
    if (flags.length === 0) continue;
    const rest = flags
      .map((match) => line.slice((match.index ?? 0) + 2))
      .join('\n')
      .replace(DOC_NAME, '')
      .replace(/「待確認」/g, '');
    if (STILL_OPEN.test(rest)) count += 1;
  }
  return count;
}
