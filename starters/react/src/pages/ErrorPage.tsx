import { Button } from '@/components/button/Button';
import { toastManager } from '@/components/toast/Toast';
import { BanIcon } from '@/icons/BanIcon';
import { FileLinesIcon } from '@/icons/FileLinesIcon';
import { navigate } from '../lib/router';

/**
 * 錯誤頁（vd-rules/patterns/states.md error-pages）：不含側欄，淺灰底，置中插圖＋標題＋說明＋按鈕；最右一顆 Primary。
 * VD 沒有錯誤頁插圖，待補；先用 VD 圖示放在插圖區代替（同 starter EmptyState 的做法）。
 */
export function ErrorPage({
  kind = '403',
}: {
  kind?: '403' | '404';
}) {
  const is403 = kind === '403';
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 bg-app-canvas p-4 text-center">
      <div
        aria-hidden
        className="flex h-47 w-60 items-center justify-center rounded-md bg-grayscale-opacity-100 text-grayscale-opacity-400"
      >
        {is403 ? (
          <BanIcon className="size-16" />
        ) : (
          <FileLinesIcon className="size-16" />
        )}
      </div>
      <h1 className="text-h2 font-medium text-grayscale-opacity-900">
        {is403 ? '你沒有存取此頁面的權限' : '找不到此頁面'}
      </h1>
      <p className="text-body text-grayscale-opacity-600">
        {is403
          ? '目前登入帳號：王小明（user@example.com）。如需權限，請聯絡系統管理者。'
          : '這個網址可能已變更或刪除，請從首頁重新進入。'}
      </p>
      <div className="flex gap-2">
        {is403 ? (
          <>
            <Button
              size="md"
              variant="default"
              theme="default"
              onClick={() => navigate('/repairs')}
            >
              回到首頁
            </Button>
            <Button
              size="md"
              theme="primary"
              onClick={() =>
                toastManager.add({
                  type: 'info',
                  title: 'POC 未串接登入，無法切換帳號',
                })
              }
            >
              切換帳號
            </Button>
          </>
        ) : (
          <Button
            size="md"
            theme="primary"
            onClick={() => navigate('/repairs')}
          >
            回到首頁
          </Button>
        )}
      </div>
    </main>
  );
}
