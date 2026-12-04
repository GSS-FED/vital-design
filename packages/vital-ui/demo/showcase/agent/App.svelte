<script lang="ts">
  import {
    AlertDialog,
    AlertDialogBackdrop,
    AlertDialogClose,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from '@ui-sdk/svelte/alert-dialog';
  import { Button } from '@ui-sdk/svelte/button';
  import { Checkbox, CheckboxGroup, CheckboxIndicator } from '@ui-sdk/svelte/checkbox';
  import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
  } from '@ui-sdk/svelte/field';
  import { Input } from '@ui-sdk/svelte/input';
  import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/svelte/menu';
  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio';
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectItemIndicator,
    SelectItemText,
    SelectTrigger,
    SelectValue,
  } from '@ui-sdk/svelte/select';
  import { Switch, SwitchThumb } from '@ui-sdk/svelte/switch';
  import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/svelte/tabs';
  import { Textarea } from '@ui-sdk/svelte/textarea';
  import { Toast, ToastClose, ToastRegion, ToastTitle, toast } from '@ui-sdk/svelte/toast';
  import { Tooltip, TooltipArrow, TooltipContent, TooltipTrigger } from '@ui-sdk/svelte/tooltip';
  import {
    SplitButton,
    SplitButtonAction,
    SplitButtonSeparator,
    SplitButtonTrigger,
  } from './lib/split-button';

  const BIO_MAX = 160;
  let bio = $state('');

  let productUpdates = $state(true);
  let securityAlerts = $state(true);
  let channels = $state<string[]>(['email']);

  const languages = [
    { value: 'zh-TW', label: '繁體中文' },
    { value: 'en', label: 'English' },
    { value: 'ja', label: '日本語' },
  ];
  let language = $state<string | null>('zh-TW');

  type Theme = 'light' | 'dark' | 'system';
  let theme = $state<string | null>('system');

  $effect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', dark);
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  });

  const themeLabels: Record<Theme, string> = { light: '淺色', dark: '深色', system: '跟隨系統' };

  function saveProfile(event: SubmitEvent) {
    event.preventDefault();
    toast.success('已儲存個人資料');
  }

  function onChannelsChange(next: string[]) {
    toast.success(next.length ? '已更新通知管道' : '已關閉所有通知管道');
  }

  function onMoreAction(value: string) {
    if (value === 'logout') toast('已登出');
    if (value === 'help') toast('即將開啟說明中心');
  }

  function onPublishMenu(value: string) {
    if (value === 'later') toast.success('已排程稍後發佈');
  }
</script>

<div class="page">
  <header class="page-header">
    <h1>設定</h1>
    <div class="page-actions">
      <Menu onAction={onMoreAction}>
        <MenuTrigger>
          {#snippet render({ props })}
            <Button {...props} data-theme="default" data-size="lg">
              更多
              <svg data-icon="inline-end" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 7.5l5 5 5-5" />
              </svg>
            </Button>
          {/snippet}
        </MenuTrigger>
        <MenuContent sideOffset={8} align="end">
          <MenuItem value="help">說明中心</MenuItem>
          <MenuSeparator />
          <MenuItem value="logout" destructive>登出</MenuItem>
        </MenuContent>
      </Menu>

      <Menu onAction={onPublishMenu}>
        <SplitButton theme="primary" size="lg" onAction={() => toast.success('已發佈')}>
          <SplitButtonAction>發佈</SplitButtonAction>
          <SplitButtonSeparator />
          <MenuTrigger>
            {#snippet render({ props })}
              <SplitButtonTrigger {...props} aria-label="更多發佈選項" />
            {/snippet}
          </MenuTrigger>
        </SplitButton>
        <MenuContent sideOffset={8} align="end">
          <MenuItem value="later">稍後發佈</MenuItem>
        </MenuContent>
      </Menu>
    </div>
  </header>

  <Tabs defaultValue="profile">
    <TabsList aria-label="設定分類">
      <TabsTab value="profile">個人資料</TabsTab>
      <TabsTab value="notifications">通知</TabsTab>
      <TabsTab value="preferences">偏好</TabsTab>
      <TabsIndicator />
    </TabsList>

    <TabsPanel value="profile" keepMounted>
      <form data-slot="card" class="section" onsubmit={saveProfile}>
        <div data-slot="card-header">
          <h2 data-slot="card-title">個人資料</h2>
          <p data-slot="card-description">其他使用者會看到你的名稱與簡介。</p>
        </div>
        <div data-slot="card-content">
          <dl class="status-list">
            <div class="status-item">
              <dt>方案</dt>
              <dd>
                <span data-slot="tag" data-variant="tint" data-color="gold">
                  <span data-slot="tag-label">Pro</span>
                </span>
              </dd>
            </div>
            <div class="status-item">
              <dt>未讀訊息</dt>
              <dd><span data-slot="badge" aria-label="3 則未讀訊息">3</span></dd>
            </div>
          </dl>

          <FieldGroup class="form-fields">
            <Field name="name">
              <FieldLabel>名稱</FieldLabel>
              <Input autocomplete="name" defaultValue="王小明" />
            </Field>
            <Field name="email">
              <FieldLabel>電子郵件</FieldLabel>
              <Input type="email" autocomplete="email" required />
              <FieldDescription>用於登入與接收帳號通知。</FieldDescription>
              <FieldError match="valueMissing">請輸入電子郵件。</FieldError>
              <FieldError match="typeMismatch">請輸入有效的電子郵件，例如 name@example.com。</FieldError>
            </Field>
            <Field name="bio">
              <FieldLabel>簡介</FieldLabel>
              <Textarea rows={4} maxlength={BIO_MAX} bind:value={bio} />
              <FieldDescription>{bio.length} / {BIO_MAX}</FieldDescription>
            </Field>
          </FieldGroup>
        </div>
        <div data-slot="card-footer" class="form-actions">
          <Button type="reset" data-theme="default">取消</Button>
          <Button type="submit">儲存</Button>
        </div>
      </form>
    </TabsPanel>

    <TabsPanel value="notifications" keepMounted>
      <section data-slot="card" class="section">
        <div data-slot="card-header">
          <h2 data-slot="card-title">通知</h2>
          <p data-slot="card-description">變更會立即套用。</p>
        </div>
        <div data-slot="card-content">
          <FieldGroup class="form-fields">
            <Field data-orientation="horizontal">
              <FieldLabel>產品更新通知</FieldLabel>
              <Switch
                bind:checked={productUpdates}
                onCheckedChange={(next) =>
                  toast.success(next ? '已開啟產品更新通知' : '已關閉產品更新通知')}
              >
                <SwitchThumb />
              </Switch>
            </Field>
            <Field data-orientation="horizontal">
              <FieldLabel>安全性警示</FieldLabel>
              <Switch
                bind:checked={securityAlerts}
                onCheckedChange={(next) =>
                  toast.success(next ? '已開啟安全性警示' : '已關閉安全性警示')}
              >
                <SwitchThumb />
              </Switch>
            </Field>
            <Field>
              <FieldLabel>通知管道</FieldLabel>
              <CheckboxGroup bind:value={channels} onValueChange={onChannelsChange}>
                <label data-slot="choice">
                  <Checkbox value="email"><CheckboxIndicator /></Checkbox>
                  Email
                </label>
                <label data-slot="choice">
                  <Checkbox value="sms"><CheckboxIndicator /></Checkbox>
                  SMS
                </label>
                <label data-slot="choice">
                  <Checkbox value="push"><CheckboxIndicator /></Checkbox>
                  Push
                </label>
              </CheckboxGroup>
            </Field>
          </FieldGroup>
        </div>
      </section>
    </TabsPanel>

    <TabsPanel value="preferences" keepMounted>
      <section data-slot="card" class="section">
        <div data-slot="card-header">
          <h2 data-slot="card-title">偏好</h2>
          <p data-slot="card-description">變更會立即套用。</p>
        </div>
        <div data-slot="card-content">
          <FieldGroup class="form-fields">
            <Field>
              <FieldLabel>語言</FieldLabel>
              <Select
                bind:value={language}
                onValueChange={(next) => {
                  const label = languages.find((item) => item.value === next)?.label;
                  if (label) toast.success(`語言已變更為${label}`);
                }}
              >
                <SelectTrigger class="select-trigger">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent sideOffset={8}>
                  {#each languages as item (item.value)}
                    <SelectItem value={item.value}>
                      <SelectItemText>{item.label}</SelectItemText>
                      <SelectItemIndicator />
                    </SelectItem>
                  {/each}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <div class="label-row">
                <FieldLabel>主題</FieldLabel>
                <Tooltip>
                  <TooltipTrigger>
                    {#snippet render({ props })}
                      <Button {...props} data-variant="text" data-size="icon-md" aria-label="主題說明">
                        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true">
                          <circle cx="10" cy="10" r="7.35" />
                          <path d="M10 9v4.5" />
                          <circle cx="10" cy="6.4" r="0.4" fill="currentColor" />
                        </svg>
                      </Button>
                    {/snippet}
                  </TooltipTrigger>
                  <TooltipContent sideOffset={8}>
                    「跟隨系統」會依作業系統的外觀設定自動切換。
                    <TooltipArrow />
                  </TooltipContent>
                </Tooltip>
              </div>
              <RadioGroup
                bind:value={theme}
                onValueChange={(next) => {
                  if (next) toast.success(`主題已變更為${themeLabels[next as Theme]}`);
                }}
              >
                <label data-slot="choice"><Radio value="light" />淺色</label>
                <label data-slot="choice"><Radio value="dark" />深色</label>
                <label data-slot="choice"><Radio value="system" />跟隨系統</label>
              </RadioGroup>
            </Field>
          </FieldGroup>
        </div>
      </section>
    </TabsPanel>
  </Tabs>

  <section data-slot="card" class="section" aria-labelledby="danger-zone-title">
    <div data-slot="card-header">
      <h2 data-slot="card-title" id="danger-zone-title" class="danger-title">危險區域</h2>
      <p data-slot="card-description">刪除帳號後，所有資料都會永久移除且無法復原。</p>
    </div>
    <div data-slot="card-footer">
      <AlertDialog
        onOpenChange={(open, details) => {
          if (!open && details.returnValue === 'confirm') toast('已刪除帳號');
        }}
      >
        <AlertDialogTrigger>
          {#snippet render({ props })}
            <Button {...props} data-variant="ghost" data-theme="alarm">刪除帳號</Button>
          {/snippet}
        </AlertDialogTrigger>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <div data-slot="dialog-header">
            <AlertDialogTitle>刪除帳號？</AlertDialogTitle>
          </div>
          <div data-slot="dialog-body">
            <AlertDialogDescription>
              你的個人資料、通知設定與所有內容都會永久刪除，且無法復原。
            </AlertDialogDescription>
          </div>
          <div data-slot="dialog-footer">
            <AlertDialogClose>
              {#snippet render({ props })}
                <Button {...props} data-theme="default">取消</Button>
              {/snippet}
            </AlertDialogClose>
            <AlertDialogClose value="confirm">
              {#snippet render({ props })}
                <Button {...props} data-theme="dangerous">刪除</Button>
              {/snippet}
            </AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  </section>
</div>

<ToastRegion side="top" align="center">
  <Toast>
    <span data-slot="toast-icon"></span>
    <ToastTitle />
    <ToastClose aria-label="關閉" />
  </Toast>
</ToastRegion>

<style>
  :global(body) {
    margin: 0;
    font-family: var(--font-sans);
    color: var(--grayscale-opacity-800);
    background: var(--background);
  }

  .page {
    min-height: 100vh;
    box-sizing: border-box;
    padding: 32px 48px 64px;
    background: var(--grayscale-opacity-100);
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  h1 {
    margin: 0;
    font-size: 24px;
    line-height: 32px;
    font-weight: 700;
    color: var(--grayscale-opacity-900);
  }

  .page-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .section {
    max-width: 720px;
    margin-top: 24px;
  }

  .danger-title {
    color: var(--destructive-500);
  }

  .status-list {
    display: flex;
    gap: 32px;
    margin: 0 0 24px;
  }

  .status-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    line-height: 20px;
  }

  .status-item dt {
    color: var(--grayscale-opacity-600);
  }

  .status-item dd {
    margin: 0;
    display: inline-flex;
  }

  :global(.form-fields) {
    max-width: 440px;
  }

  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .label-row {
    display: flex;
    align-items: center;
    gap: 4px;
  }
</style>
