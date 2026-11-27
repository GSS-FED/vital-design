<script lang="ts">
  import {
    AlertDialog,
    AlertDialogClose,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogTitle,
  } from '@ui-sdk/svelte/alert-dialog';
  import { Button } from '@ui-sdk/svelte/button';
  import {
    Dialog,
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogTitle,
  } from '@ui-sdk/svelte/dialog';
  import { Field, FieldLabel } from '@ui-sdk/svelte/field';
  import { Input } from '@ui-sdk/svelte/input';
  import {
    Popover,
    PopoverArrow,
    PopoverContent,
    PopoverDescription,
    PopoverTitle,
    PopoverTrigger,
  } from '@ui-sdk/svelte/popover';
  import { Textarea } from '@ui-sdk/svelte/textarea';
  import {
    Toast,
    ToastRegion,
    ToastTitle,
    createToaster,
  } from '@ui-sdk/svelte/toast';
  import { onDestroy, onMount } from 'svelte';

  const projects = [
    { name: '官網改版', owner: '林佳穎', status: '進行中', color: 'blue', updated: '11 月 26 日' },
    { name: '行動 App', owner: '陳冠宇', status: '測試中', color: 'gold', updated: '11 月 25 日' },
    { name: '年度報告', owner: '王怡君', status: '已封存', color: undefined, updated: '11 月 20 日' },
    { name: '客服中心', owner: '張書豪', status: '進行中', color: 'blue', updated: '11 月 18 日' },
  ];

  // The showcase keeps the toast up; the contract's 5s default would hide it.
  const toast = createToaster();
  onMount(() => {
    toast.success('已封存「年度報告」', { duration: Infinity });
  });
  onDestroy(() => {
    toast.dismiss();
  });
</script>

<div class="sc-dialogs">
  <header class="sc-dialogs-header">
    <div>
      <h1 class="sc-dialogs-title">專案</h1>
      <p class="sc-dialogs-subtitle">4 個專案・團隊空間「產品設計部」</p>
    </div>
    <div class="sc-dialogs-actions">
      <Popover defaultOpen>
        <PopoverTrigger>
          {#snippet render({ props })}
            <button {...props} type="button" data-slot="button" data-theme="default">分享</button>
          {/snippet}
        </PopoverTrigger>
        <PopoverContent side="bottom" align="end" sideOffset={8} class="sc-dialogs-popover">
          <PopoverArrow />
          <PopoverTitle>分享連結</PopoverTitle>
          <PopoverDescription>知道連結的團隊成員都能檢視這份專案清單。</PopoverDescription>
          <div class="sc-dialogs-share-row">
            <Input readonly aria-label="專案清單連結" defaultValue="vital.design/p/8f3k2q" />
            <Button type="button" data-theme="primary">複製連結</Button>
          </div>
        </PopoverContent>
      </Popover>
      <Button type="button" data-theme="primary">新增專案</Button>
    </div>
  </header>

  <table class="sc-dialogs-table">
    <thead>
      <tr>
        <th>專案名稱</th>
        <th>負責人</th>
        <th>狀態</th>
        <th>更新時間</th>
      </tr>
    </thead>
    <tbody>
      {#each projects as project (project.name)}
        <tr>
          <td>{project.name}</td>
          <td>{project.owner}</td>
          <td>
            <span data-slot="tag" data-variant="tint" data-color={project.color}>{project.status}</span>
          </td>
          <td>{project.updated}</td>
        </tr>
      {/each}
    </tbody>
  </table>

  <Dialog defaultOpen>
    <DialogBackdrop />
    <DialogContent inline initialFocus="none" data-size="small" class="sc-dialogs-edit">
      <div data-slot="dialog-header">
        <DialogTitle>編輯專案</DialogTitle>
        <DialogClose aria-label="關閉" />
      </div>
      <div data-slot="dialog-body">
        <div data-slot="field-group">
          <Field name="name">
            <FieldLabel>專案名稱</FieldLabel>
            <Input required defaultValue="官網改版" />
          </Field>
          <Field name="description">
            <FieldLabel>說明</FieldLabel>
            <Textarea rows={3} defaultValue="2027 年第一季上線，含品牌視覺與產品頁改版。" />
          </Field>
        </div>
      </div>
      <div data-slot="dialog-footer">
        <DialogClose>
          {#snippet render({ props })}
            <button {...props} type="button" data-slot="button" data-theme="default">取消</button>
          {/snippet}
        </DialogClose>
        <Button type="button" data-theme="primary">儲存</Button>
      </div>
    </DialogContent>
  </Dialog>

  <AlertDialog defaultOpen>
    <AlertDialogContent inline initialFocus="none" data-size="small" class="sc-dialogs-delete">
      <div data-slot="dialog-header">
        <AlertDialogTitle>刪除「行動 App」？</AlertDialogTitle>
      </div>
      <div data-slot="dialog-body">
        <AlertDialogDescription>專案與 12 份文件會一起刪除，無法復原。</AlertDialogDescription>
      </div>
      <div data-slot="dialog-footer">
        <AlertDialogClose>
          {#snippet render({ props })}
            <button {...props} type="button" data-slot="button" data-theme="default">取消</button>
          {/snippet}
        </AlertDialogClose>
        <AlertDialogClose value="confirm">
          {#snippet render({ props })}
            <button {...props} type="button" data-slot="button" data-theme="dangerous">刪除</button>
          {/snippet}
        </AlertDialogClose>
      </div>
    </AlertDialogContent>
  </AlertDialog>

  <ToastRegion toaster={toast} side="top" align="center" aria-label="通知">
    <Toast>
      <span data-slot="toast-icon"></span>
      <ToastTitle />
    </Toast>
  </ToastRegion>
</div>
