import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogViewport,
} from '@/components/alert-dialog/AlertDialog';
import { Button } from '@/components/button/Button';
import { CircleExclamationSolidIcon } from '@/icons/CircleExclamationSolidIcon';
import type { ReactNode } from 'react';

/**
 * Alert 二次確認（vd-rules/components/feedback.md confirm；2026-11-24 設計會議）。
 * = Figma「Feedback › Alert › 操作確認」＝ VD AlertDialog：頂端置中、不自動消失；
 * 警告圖示＋標題問句＋說明；footer 文字按鈕［取消］［動作］，刪除類動作紅字（alarm）。
 * VD AlertDialog 預設就在頂端，這裡用 Viewport 的 `pt-17` 讓它落在頁首下方。
 */
export function ConfirmAlert({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = '取消',
  danger = false,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** 問句，寫出動作與對象：「確定要刪除 3 筆報修單？」 */
  title: ReactNode;
  /** 說明後果：「刪除後無法復原。」 */
  description?: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  /** 刪除、捨棄這類動作：確認鈕用紅字 */
  danger?: boolean;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogPortal>
        <AlertDialogBackdrop />
        <AlertDialogViewport className="pt-17">
          <AlertDialogPopup>
            <AlertDialogBody>
              <AlertDialogMedia className="text-warning-500">
                <CircleExclamationSolidIcon />
              </AlertDialogMedia>
              <AlertDialogHeader>
                <AlertDialogTitle>{title}</AlertDialogTitle>
                {description ? (
                  <AlertDialogDescription>
                    {description}
                  </AlertDialogDescription>
                ) : null}
              </AlertDialogHeader>
            </AlertDialogBody>
            <AlertDialogFooter>
              <AlertDialogClose
                render={
                  <Button
                    variant="text"
                    size="md"
                    className="text-grayscale-opacity-600"
                  />
                }
              >
                {cancelLabel}
              </AlertDialogClose>
              <Button
                variant="text"
                size="md"
                theme={danger ? 'alarm' : 'primary'}
                onClick={onConfirm}
              >
                {confirmLabel}
              </Button>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialogViewport>
      </AlertDialogPortal>
    </AlertDialog>
  );
}
