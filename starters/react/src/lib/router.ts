import { useSyncExternalStore } from 'react';

/** 🆕 規則沒有指定路由方案；POC 用 hash 路由，不加依賴。 */
function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

function getHash() {
  return window.location.hash.replace(/^#/, '') || '/repairs';
}

/** 路徑（不含 ?query） */
export function usePath() {
  const hash = useSyncExternalStore(subscribe, getHash, getHash);
  return hash.split('?')[0] ?? '/home';
}

/** hash 裡的 ?query（例：#/home?demo=error） */
export function useQuery() {
  const hash = useSyncExternalStore(subscribe, getHash, getHash);
  return new URLSearchParams(hash.split('?')[1] ?? '');
}

/**
 * 🆕 離開保護（settings-page.md unsavedGuard）：有未儲存變更的頁面註冊 guard，
 * 點側欄、返回、navigate() 都會先問 guard；guard 回傳 false 就不換頁，由頁面自己跳確認彈窗。
 */
type Guard = (to: string) => boolean;
let guard: Guard | null = null;
/** 已放行的路徑；瀏覽器返回被 guard 擋下時寫回這裡 */
let current = typeof window === 'undefined' ? '' : getHash();

export function setNavigationGuard(fn: Guard) {
  guard = fn;
  return () => {
    if (guard === fn) guard = null;
  };
}

export function navigate(
  path: string,
  { force = false }: { force?: boolean } = {},
) {
  if (!force && guard && !guard(path)) return;
  current = path;
  window.location.hash = path;
}

export function href(path: string) {
  return `#${path}`;
}

if (typeof document !== 'undefined') {
  // 瀏覽器返回／前進只會觸發 hashchange。這裡在 usePath 的訂閱之前註冊，
  // guard 拒絕時用 pushState 把 hash 寫回去（不會再觸發 hashchange），畫面就不會換。
  window.addEventListener('hashchange', () => {
    const to = getHash();
    if (to === current) return;
    if (guard && !guard(to)) {
      history.pushState(null, '', `#${current}`);
      return;
    }
    current = to;
  });
  document.addEventListener(
    'click',
    (event) => {
      if (
        !guard ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey
      )
        return;
      const anchor = (event.target as Element | null)?.closest?.(
        'a[href^="#/"]',
      );
      if (!anchor) return;
      const to = anchor.getAttribute('href')?.slice(1) ?? '';
      if (to === getHash()) return;
      if (!guard(to)) event.preventDefault();
    },
    true,
  );
}
