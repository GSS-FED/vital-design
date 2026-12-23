# Vittal Design + ui-sdk

> 使用 @ui-sdk 為 Vital UI 加入互動行為，支援 React、Svelte、Vue、Solid 和 Web Components。

> **實驗性功能**
>
> `@fed/vital-ui` 尚未發布，API 仍可能變動。React
> 專案請使用目前正式支援的 [registry](/zh-tw/docs/registry) 安裝元件。

[Vittal Design 設計系統](/zh-tw/docs/experimental/design-system) 用 CSS 定義外觀。你可以搭配 [`@ui-sdk`](https://ui-sdk.dev) 管理元件狀態、鍵盤操作、焦點和 ARIA 屬性。React、Svelte、Vue、Solid 和 Web Components 版本都會產生相同的 `data-slot` 和狀態屬性，因此可直接共用同一套樣式。只有 Vittal Design 特有的元件才需要額外的基礎元件。

## 同一個畫面，三種框架

切換分頁，即可比較三種框架如何實作同一個通知設定表單。

```tsx title="react/NotificationSettings.tsx"
import { Button } from '@ui-sdk/react/button';
import { Field, FieldLabel } from '@ui-sdk/react/field';
import { Input } from '@ui-sdk/react/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';

export function NotificationSettings() {
  return (
    <form data-slot="field-group">
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input required defaultValue="team@vital.design" />
      </Field>

      <Field data-orientation="horizontal">
        <FieldLabel>Weekly digest</FieldLabel>
        <Switch defaultChecked>
          <SwitchThumb />
        </Switch>
      </Field>

      <Field name="region">
        <FieldLabel>Region</FieldLabel>
        <Select defaultValue="taipei">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent sideOffset={8}>
            <SelectItem value="taipei">
              <SelectItemText>Taipei</SelectItemText>
            </SelectItem>
            <SelectItem value="tokyo">
              <SelectItemText>Tokyo</SelectItemText>
            </SelectItem>
          </SelectContent>
        </Select>
      </Field>

      <div className="form-actions">
        <Button type="button" data-theme="default">
          Cancel
        </Button>
        <Button type="button" data-theme="primary">
          Save
        </Button>
      </div>
    </form>
  );
}
```

```svelte title="svelte/NotificationSettings.svelte"
<script lang="ts">
  import { Button } from '@ui-sdk/svelte/button';
  import { Field, FieldLabel } from '@ui-sdk/svelte/field';
  import { Input } from '@ui-sdk/svelte/input';
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectItemText,
    SelectTrigger,
    SelectValue,
  } from '@ui-sdk/svelte/select';
  import { Switch, SwitchThumb } from '@ui-sdk/svelte/switch';
</script>

<form data-slot="field-group">
  <Field name="email">
    <FieldLabel>Email</FieldLabel>
    <Input required defaultValue="team@vital.design" />
  </Field>

  <Field data-orientation="horizontal">
    <FieldLabel>Weekly digest</FieldLabel>
    <Switch defaultChecked>
      <SwitchThumb />
    </Switch>
  </Field>

  <Field name="region">
    <FieldLabel>Region</FieldLabel>
    <Select defaultValue="taipei">
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent sideOffset={8}>
        <SelectItem value="taipei">
          <SelectItemText>Taipei</SelectItemText>
        </SelectItem>
        <SelectItem value="tokyo">
          <SelectItemText>Tokyo</SelectItemText>
        </SelectItem>
      </SelectContent>
    </Select>
  </Field>

  <div class="form-actions">
    <Button type="button" data-theme="default">Cancel</Button>
    <Button type="button" data-theme="primary">Save</Button>
  </div>
</form>
```

```html title="web/NotificationSettings.html"
<script type="module">
  import '@ui-sdk/web/button';
  import '@ui-sdk/web/field';
  import '@ui-sdk/web/input';
  import '@ui-sdk/web/select';
  import '@ui-sdk/web/switch';
</script>

<form data-slot="field-group">
  <ui-field name="email">
    <ui-field-label>Email</ui-field-label>
    <ui-input><input required value="team@vital.design" /></ui-input>
  </ui-field>

  <ui-field data-orientation="horizontal">
    <ui-field-label>Weekly digest</ui-field-label>
    <ui-switch default-checked><ui-switch-thumb></ui-switch-thumb></ui-switch>
  </ui-field>

  <ui-field name="region">
    <ui-field-label>Region</ui-field-label>
    <ui-select default-value="taipei">
      <ui-select-trigger>
        <button type="button"><ui-select-value></ui-select-value></button>
      </ui-select-trigger>
      <ui-select-content side-offset="8">
        <ui-select-item value="taipei">
          <ui-select-item-text>Taipei</ui-select-item-text>
        </ui-select-item>
        <ui-select-item value="tokyo">
          <ui-select-item-text>Tokyo</ui-select-item-text>
        </ui-select-item>
      </ui-select-content>
    </ui-select>
  </ui-field>

  <div class="form-actions">
    <ui-button><button type="button" data-theme="default">Cancel</button></ui-button>
    <ui-button><button type="button" data-theme="primary">Save</button></ui-button>
  </div>
</form>
```

三種框架共用同一份樣式表。按鈕列的排列方式由應用程式決定，以下範例使用 VD 的間距規格。

```css title="screen.css"
@import '@fed/vital-ui/tokens.css';
@import '@fed/vital-ui/styles.css';

/* Layout you own, built from VD's 4px spacing scale. */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
```

跨框架測試會分別渲染這三個版本，並逐一比對各部件的 CSS 計算值（`packages/vital-ui/test/cross-framework.test.tsx`）。

## 設定

1. 安裝對應框架的套件。所有 `@ui-sdk` 套件都應使用相同版本。

   | 技術棧                   | Binding          |
   | --------------------- | ---------------- |
   | React                 | `@ui-sdk/react`  |
   | Svelte 5              | `@ui-sdk/svelte` |
   | Vue                   | `@ui-sdk/vue`    |
   | Solid                 | `@ui-sdk/solid`  |
   | Web Components／純 HTML | `@ui-sdk/web`    |

   目前已測試 React、Svelte 和 Web Components。Vue 和 Solid 遵循相同的 `@ui-sdk` 規格，但尚未測試。

2. 載入 [VD 的 CSS](/zh-tw/docs/experimental/design-system#載入-css)。

3. 使用 `@ui-sdk` 元件，把 VD 的 `data-*` 屬性放在帶 `data-slot` 的元素上。React、Svelte、Vue、Solid 直接傳給元件；`@ui-sdk/web` 包住原生控制項，所以要放在裡面的元素：`<ui-button><button data-theme="primary">`。

請透過元件的 props 控制狀態。`@ui-sdk` 會自動產生 `data-checked` 等狀態屬性。

### 不用 build 工具

製作原型或讓 AI 助理試做時，只需一個 HTML 檔案。從本站載入 VD 的 CSS，再從 CDN 載入需要的 `@ui-sdk/web` 元素。`@ui-sdk` 請用 VD 測試過的版本。

```html
<link
  rel="stylesheet"
  href="https://vittal.design/vital-ui/v0/tokens.css"
/>
<link
  rel="stylesheet"
  href="https://vittal.design/vital-ui/v0/styles.css"
/>
<script
  type="module"
  src="https://esm.sh/@ui-sdk/web@0.1.0-beta.23/button"
></script>
<script
  type="module"
  src="https://esm.sh/@ui-sdk/web@0.1.0-beta.23/switch"
></script>

<ui-button><button data-theme="primary">儲存</button></ui-button>
<ui-switch aria-label="每週摘要"
  ><ui-switch-thumb></ui-switch-thumb
></ui-switch>
```

`https://vittal.design/vital-ui/v0/verify.js` 可用來檢查頁面是否符合規格。同一目錄下的 `primitives.js` 提供 VD 特有的基礎元件。

## VD 獨有的元件

SplitButton 沒有對應的 `@ui-sdk` 元件。VD 透過 `@ui-sdk/core` 定義其互動行為。請使用對應框架的 `createParts` 建立各個子元件。

```ts
import { splitButton } from '@fed/vital-ui/primitives';
import { createParts } from '@ui-sdk/react/primitive';

// 或 @ui-sdk/svelte/primitive

const parts = createParts(splitButton, {
  root: 'div',
  action: 'button',
  separator: 'span',
  trigger: 'button',
});

export const SplitButton = parts.Root; // props: theme, size, disabled, onAction
export const SplitButtonAction = parts.Action;
export const SplitButtonSeparator = parts.Separator;
export const SplitButtonTrigger = parts.Trigger; // 記得給 aria-label
```

`@ui-sdk/core` 是 `@fed/vital-ui` 的選用 peer dependency，只有用 primitive 時需要，版本請和你的 binding 一致。

## Svelte 搭配 Vite

`@ui-sdk/svelte` 發佈的是未編譯的 `.svelte` 檔。用到 VD primitive 時，兩個套件都要排除在 pre-bundling 之外，才會共用同一份 `@ui-sdk/core`：

```ts title="vite.config.ts"
optimizeDeps: {
  exclude: ['@ui-sdk/svelte', '@ui-sdk/core'],
},
```
