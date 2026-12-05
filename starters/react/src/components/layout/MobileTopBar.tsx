import { Avatar } from '@/components/avatar/Avatar';
import { Button } from '@/components/button/Button';
import { useSidebar } from '@/components/sidebar/Sidebar';
import { PanelLeftIcon } from '@/icons/PanelLeftIcon';
import { PlusIcon } from '@/icons/PlusIcon';
import { navigate } from '../../lib/router';
import { MOBILE_SHELL } from './mobileShell';

/**
 * 手機頂列（< 768）：≡｜搜尋（或 Logo）｜＋｜頭像，高 56。
 * 通知鈴鐺：VD icon set 沒有鈴鐺圖示（components/gaps.md），有通知功能的產品自行加在頭像左側。
 */
export function MobileTopBar() {
  const { setOpenMobile } = useSidebar();
  const create = MOBILE_SHELL.create;
  return (
    <div className="flex h-14 shrink-0 items-center gap-2 border-b border-grayscale-opacity-200 bg-background px-2 md:hidden">
      <Button
        variant="text"
        theme="default"
        size="icon-lg"
        aria-label="開啟選單"
        data-mobile-menu=""
        onClick={() => setOpenMobile(true)}
      >
        <PanelLeftIcon className="size-5" />
      </Button>
      <div className="flex min-w-0 flex-1 items-center">
        {MOBILE_SHELL.onSearch ? (
          <button
            type="button"
            onClick={MOBILE_SHELL.onSearch}
            className="h-8 w-full rounded-full bg-grayscale-opacity-100 px-3 text-left text-body text-grayscale-opacity-500 focus-visible:shadow-focus-ring-primary focus-visible:outline-none"
          >
            搜尋…
          </button>
        ) : (
          <img
            src={MOBILE_SHELL.logo}
            alt={MOBILE_SHELL.productName}
            className="h-6 w-auto object-contain"
          />
        )}
      </div>
      {create ? (
        <Button
          variant="text"
          theme="primary"
          size="icon-lg"
          aria-label={create.label}
          onClick={() => navigate(create.path)}
        >
          <PlusIcon className="size-5" />
        </Button>
      ) : null}
      <Avatar
        name={MOBILE_SHELL.userName}
        size="sm"
        className="mr-2 size-8 shrink-0"
      />
    </div>
  );
}
