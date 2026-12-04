// The `{' '}` between sibling parts reproduce the whitespace the HTML
// versions have, so each part's text (its key in the style comparison)
// is the same in every runtime.
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@ui-sdk/react/alert-dialog';
import { Button } from '@ui-sdk/react/button';
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@ui-sdk/react/dialog';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from '@ui-sdk/react/drawer';
import { Field, FieldLabel } from '@ui-sdk/react/field';
import { Input } from '@ui-sdk/react/input';
import {
  Popover,
  PopoverArrow,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@ui-sdk/react/popover';
import { Textarea } from '@ui-sdk/react/textarea';
import {
  Toast,
  ToastRegion,
  ToastTitle,
  createToaster,
} from '@ui-sdk/react/toast';
import { useEffect, useState } from 'react';

const PROJECTS = [
  {
    name: '官網改版',
    owner: '林佳穎',
    status: '進行中',
    color: 'blue',
    updated: '11 月 26 日',
  },
  {
    name: '行動 App',
    owner: '陳冠宇',
    status: '測試中',
    color: 'gold',
    updated: '11 月 25 日',
  },
  {
    name: '年度報告',
    owner: '王怡君',
    status: '已封存',
    color: undefined,
    updated: '11 月 20 日',
  },
  {
    name: '客服中心',
    owner: '張書豪',
    status: '進行中',
    color: 'blue',
    updated: '11 月 18 日',
  },
];

export default function Scene() {
  // The showcase keeps the toast up; the contract's 5s default would hide it.
  const [toast] = useState(() => createToaster());
  useEffect(() => {
    toast.success('已封存「年度報告」', { duration: Infinity });
    return () => {
      toast.dismiss();
    };
  }, [toast]);

  return (
    <div className="sc-dialogs">
      <header className="sc-dialogs-header">
        <div>
          <h1 className="sc-dialogs-title">專案</h1>
          <p className="sc-dialogs-subtitle">
            4 個專案・團隊空間「產品設計部」
          </p>
        </div>
        <div className="sc-dialogs-actions">
          <Popover defaultOpen>
            <PopoverTrigger
              render={
                <button
                  type="button"
                  data-slot="button"
                  data-theme="default"
                />
              }
            >
              分享
            </PopoverTrigger>
            <PopoverContent
              side="bottom"
              align="end"
              sideOffset={8}
              className="sc-dialogs-popover"
            >
              <PopoverArrow />
              <PopoverTitle>分享連結</PopoverTitle>{' '}
              <PopoverDescription>
                知道連結的團隊成員都能檢視這份專案清單。
              </PopoverDescription>{' '}
              <div className="sc-dialogs-share-row">
                <Input
                  readOnly
                  aria-label="專案清單連結"
                  defaultValue="vital.design/p/8f3k2q"
                />
                <Button type="button" data-theme="primary">
                  複製連結
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          <Button type="button" data-theme="primary">
            新增專案
          </Button>
        </div>
      </header>

      <table className="sc-dialogs-table">
        <thead>
          <tr>
            <th>專案名稱</th>
            <th>負責人</th>
            <th>狀態</th>
            <th>更新時間</th>
          </tr>
        </thead>
        <tbody>
          {PROJECTS.map((project) => (
            <tr key={project.name}>
              <td>{project.name}</td>
              <td>{project.owner}</td>
              <td>
                <span
                  data-slot="tag"
                  data-variant="tint"
                  data-color={project.color}
                >
                  {project.status}
                </span>
              </td>
              <td>{project.updated}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* One backdrop for both dialogs; scene.css puts them side by side. */}
      <Dialog defaultOpen>
        <DialogBackdrop />
        <DialogContent
          inline
          initialFocus="none"
          data-size="small"
          className="sc-dialogs-edit"
        >
          <div data-slot="dialog-header">
            <DialogTitle>編輯專案</DialogTitle>
          </div>{' '}
          <div data-slot="dialog-body">
            <div data-slot="field-group">
              <Field name="name">
                <FieldLabel>專案名稱</FieldLabel>
                <Input required defaultValue="官網改版" />
              </Field>{' '}
              <Field name="description">
                <FieldLabel>說明</FieldLabel>{' '}
                <Textarea
                  rows={3}
                  defaultValue="2027 年第一季上線，含品牌視覺與產品頁改版。"
                />
              </Field>
            </div>
          </div>{' '}
          <div data-slot="dialog-footer">
            <DialogClose
              render={
                <button
                  type="button"
                  data-slot="button"
                  data-theme="default"
                />
              }
            >
              取消
            </DialogClose>{' '}
            <Button type="button" data-theme="primary">
              儲存
            </Button>
          </div>
          <DialogClose aria-label="關閉" />
        </DialogContent>
      </Dialog>

      <AlertDialog defaultOpen>
        <AlertDialogContent
          inline
          initialFocus="none"
          className="sc-dialogs-delete"
        >
          <div data-slot="dialog-header">
            <AlertDialogTitle>刪除「行動 App」？</AlertDialogTitle>
          </div>{' '}
          <div data-slot="dialog-body">
            <AlertDialogDescription>
              專案與 12 份文件會一起刪除，無法復原。
            </AlertDialogDescription>
          </div>{' '}
          <div data-slot="dialog-footer">
            <AlertDialogClose
              render={
                <button
                  type="button"
                  data-slot="button"
                  data-theme="default"
                />
              }
            >
              取消
            </AlertDialogClose>{' '}
            <AlertDialogClose
              value="confirm"
              render={
                <button
                  type="button"
                  data-slot="button"
                  data-theme="dangerous"
                />
              }
            >
              刪除
            </AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      {/* A side panel beside the list: non-modal, no backdrop. scene.css
          places it at the right of the scene, under the 分享 popover. */}
      <Drawer defaultOpen side="right" modal={false}>
        <DrawerContent
          initialFocus="none"
          className="sc-dialogs-sheet"
        >
          <div data-slot="sheet-header">
            <DrawerTitle>官網改版</DrawerTitle>{' '}
            <DrawerDescription>
              專案詳情・11 月 26 日更新
            </DrawerDescription>
          </div>{' '}
          <div data-slot="sheet-body">
            <dl className="sc-dialogs-fields">
              <div>
                <dt>負責人</dt>
                <dd>林佳穎</dd>
              </div>{' '}
              <div>
                <dt>狀態</dt>
                <dd>
                  <span
                    data-slot="tag"
                    data-variant="tint"
                    data-color="blue"
                  >
                    進行中
                  </span>
                </dd>
              </div>{' '}
              <div>
                <dt>預計上線</dt>
                <dd>2027 年第一季</dd>
              </div>{' '}
              <div>
                <dt>說明</dt>
                <dd>含品牌視覺與產品頁改版。</dd>
              </div>
            </dl>
          </div>{' '}
          <div data-slot="sheet-footer">
            <Button
              type="button"
              data-variant="text"
              data-theme="alarm"
            >
              刪除專案
            </Button>{' '}
            <Button type="button" data-theme="default">
              開啟完整頁面
            </Button>
          </div>
          <DrawerClose aria-label="關閉" />
        </DrawerContent>
      </Drawer>

      <ToastRegion
        toaster={toast}
        side="top"
        align="center"
        aria-label="通知"
      >
        {() => (
          <Toast>
            <span data-slot="toast-icon" />
            <ToastTitle />
          </Toast>
        )}
      </ToastRegion>
    </div>
  );
}
