// Shared by sync-rules.ts. The rules repo marks an open question with a
// warning line. Counting every occurrence of 待確認 also counts document
// names ("差異待確認表") and lines that say the question is closed.

export const RULES_REPO =
  'https://git.gss.com.tw/FED/vittal-design-rules';

const DOC_NAME = /差異待確認表|待確認統整/g;
const STILL_OPEN = /待定|待確認|待設計|待前端|待工程確認|草案/;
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
 * mark is followed by 待定, 待確認, 待設計, 待前端, 待工程確認 or 草案.
 * Document names and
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

/** Public rule paths the contract links, after symlink targets are resolved. */
export const RULE_LINK_PREFIX =
  'skills/vittal-design-rules/references/';

/** Blob path for a public rule link. Symlinked commits store the file under the skill. */
export function ruleBlobPath(
  linkPath: string,
  treePaths: readonly string[],
): string {
  const target = `${RULE_LINK_PREFIX}${linkPath}`;
  return treePaths.includes(target) ? target : linkPath;
}

export function ruleLinkPath(treePath: string): string | null {
  if (!treePath.startsWith(RULE_LINK_PREFIX)) return null;
  const link = treePath.slice(RULE_LINK_PREFIX.length);
  if (link === 'tokens.md' || link === 'content.md') return link;
  if (
    (link.startsWith('components/') ||
      link.startsWith('patterns/')) &&
    link.endsWith('.md')
  ) {
    return link;
  }
  return null;
}

const EXCLUDED_RULES = new Set([
  'components/api-pitfalls.md', // React component APIs
  'components/gaps.md', // what the React registry lacks
]);

/**
 * Framework-neutral rule files at a commit: tokens, copy, components and page
 * patterns. `git ls-tree` does not follow the rules repo's symlinks, so pass
 * every path from `git ls-tree -r` and this maps
 * `skills/vittal-design-rules/references/...` back to the public link path.
 * A checkout that still stores the files at the link path is listed as-is.
 */
export function listRuleFiles(
  treePaths: readonly string[],
): string[] {
  const files = new Set<string>();
  for (const path of treePaths) {
    if (!path) continue;
    const link = ruleLinkPath(path) ?? path;
    const included =
      link === 'tokens.md' ||
      link === 'content.md' ||
      /^components\/.+\.md$/.test(link) ||
      /^patterns\/.+\.md$/.test(link);
    if (included && !EXCLUDED_RULES.has(link)) files.add(link);
  }
  return [...files].sort();
}
