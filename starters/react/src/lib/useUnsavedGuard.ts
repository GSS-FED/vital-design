import { useCallback, useEffect, useRef, useState } from 'react';
import { navigate, setNavigationGuard } from './router';

/**
 * 有未儲存變更時離開要先確認（vd-rules/patterns/settings-page.md unsavedGuard）：
 * 切換分頁、切換左側項目、點側欄選單、返回 → 360 確認彈窗；關閉分頁或重新整理 → beforeunload。
 * 🆕 規則只定義了 UI，沒有提供共用寫法；這裡自己做成 hook。
 * ⚠️ 換頁攔截靠 starter 的 hash 路由（setNavigationGuard）。專案改用 react-router 時，這支要換成
 *    vd-rules/engineering.md「路由」的 useBlocker 版（要用 data router），回傳值相同、頁面不用改。
 */
export function useUnsavedGuard(dirty: boolean) {
  const [open, setOpen] = useState(false);
  const pending = useRef<(() => void) | null>(null);

  /** 頁內切換（切類別、切分頁、按返回）：有變更就先問 */
  const requestLeave = useCallback(
    (action: () => void) => {
      if (!dirty) {
        action();
        return;
      }
      pending.current = action;
      setOpen(true);
    },
    [dirty],
  );

  useEffect(() => {
    if (!dirty) return;
    const off = setNavigationGuard((to) => {
      pending.current = () => navigate(to, { force: true });
      setOpen(true);
      return false;
    });
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => {
      off();
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, [dirty]);

  return {
    requestLeave,
    dialogProps: {
      open,
      onStay: () => {
        pending.current = null;
        setOpen(false);
      },
      onDiscard: () => {
        const action = pending.current;
        pending.current = null;
        setOpen(false);
        action?.();
      },
    },
  };
}
