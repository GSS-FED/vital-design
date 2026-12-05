import { ConfirmAlert } from './ConfirmAlert';

/**
 * 有未儲存的變更（vd-rules/patterns/settings-page.md unsavedGuard）：
 * Alert 二次確認（ConfirmAlert＝VD AlertDialog，頂端置中）；標題「有未儲存的變更」；說明「離開後，這次的修改不會保存。」；
 * ［留在此頁］［捨棄變更（紅字）］
 */
export function UnsavedDialog({
  open,
  onStay,
  onDiscard,
}: {
  open: boolean;
  onStay: () => void;
  onDiscard: () => void;
}) {
  return (
    <ConfirmAlert
      open={open}
      onOpenChange={(next) => !next && onStay()}
      title="有未儲存的變更"
      description="離開後，這次的修改不會保存。"
      cancelLabel="留在此頁"
      confirmLabel="捨棄變更"
      danger
      onConfirm={onDiscard}
    />
  );
}
