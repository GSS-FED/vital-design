import { Button } from '@ui-sdk/react/button';
import {
  Checkbox,
  CheckboxGroup,
  CheckboxIndicator,
} from '@ui-sdk/react/checkbox';
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@ui-sdk/react/field';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@ui-sdk/react/number-input';
import {
  Radio,
  RadioGroup,
  RadioIndicator,
} from '@ui-sdk/react/radio';
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Separator } from '@ui-sdk/react/separator';
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from '@ui-sdk/react/slider';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import {
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
} from '@ui-sdk/react/tabs';
import { Textarea } from '@ui-sdk/react/textarea';
import { Fragment, useState } from 'react';
import {
  SplitButton,
  SplitButtonAction,
  SplitButtonSeparator,
  SplitButtonTrigger,
} from '../../../test/bindings/split-button-react';

const addMonths = (month: string, months: number) => {
  const [year, m] = month.split('-').map(Number);
  const index = year * 12 + (m - 1) + months;
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}`;
};

// The calendar is anchored to the whole field, not the trigger (hidden once
// there is a value). Same selector in every runtime, so all of them position it
// the same way.
const DATE_FIELD = ".sc-settings [data-slot='date-picker-field']";

// Nickname and status message allow 20 characters; the count turns red and
// the field invalid past that.
const LIMIT = 20;
const count = (text: string) => text.length;

// Team members, grouped by role. One row is checked and one name is being
// edited, so the Grid shows those states.
type Member = {
  name: string;
  role: { label: string; color?: string };
  joined: string;
  access: boolean;
  selected?: boolean;
  editing?: boolean;
};

const MEMBER_GROUPS: {
  name: string;
  checked: boolean | 'indeterminate';
  members: Member[];
}[] = [
  {
    name: '管理員',
    checked: false,
    members: [
      {
        name: '林佳穎',
        role: { label: '擁有者', color: 'indigo' },
        joined: '2024/03/18',
        access: true,
        editing: true,
      },
      {
        name: '王大明',
        role: { label: '管理員', color: 'blue' },
        joined: '2025/01/06',
        access: true,
      },
    ],
  },
  {
    name: '一般成員',
    checked: 'indeterminate',
    members: [
      {
        name: '陳怡君',
        role: { label: '編輯者', color: 'teal' },
        joined: '2025/06/23',
        access: false,
        selected: true,
      },
      {
        name: '張志豪',
        role: { label: '檢視者' },
        joined: '2025/09/01',
        access: false,
      },
      {
        name: '李美玲',
        role: { label: '編輯者', color: 'teal' },
        joined: '2026/02/14',
        access: false,
      },
    ],
  },
];

function MemberRow({ member }: { member: Member }) {
  return (
    <tr
      data-slot="table-row"
      data-selected={member.selected || undefined}
    >
      <td data-slot="table-cell" data-pinned="left">
        <Checkbox
          defaultChecked={member.selected}
          aria-label={`選取 ${member.name}`}
        >
          <CheckboxIndicator />
        </Checkbox>
      </td>
      <td data-slot="table-cell" data-editable="">
        {member.editing ? (
          <input
            data-slot="editable-input"
            aria-label="姓名"
            defaultValue={member.name}
          />
        ) : (
          <button type="button" data-slot="editable-display">
            {member.name}
          </button>
        )}
      </td>
      <td data-slot="table-cell" data-editable="">
        <button
          type="button"
          data-slot="popover-edit-trigger"
          aria-label={`角色 ${member.role.label}`}
          aria-haspopup="dialog"
          aria-expanded="false"
        >
          <span
            data-slot="tag"
            data-variant="tint"
            data-color={member.role.color}
          >
            <span data-slot="tag-action">
              <span data-slot="tag-label">{member.role.label}</span>
            </span>
          </span>
        </button>
      </td>
      <td data-slot="table-cell">{member.joined}</td>
      <td data-slot="table-cell">
        <Switch
          defaultChecked={member.access}
          aria-label={`${member.name} 的管理權限`}
        >
          <SwitchThumb />
        </Switch>
      </td>
      <td data-slot="table-cell" data-pinned="right">
        {/* Empty: the table styles draw the ⋯. */}
        <Button
          type="button"
          data-variant="text"
          data-size="icon-lg"
          aria-label={`${member.name} 的更多操作`}
        />
      </td>
    </tr>
  );
}

export default function Scene() {
  // The calendar starts open (so the showcase shows it) and stays open when
  // focus or the window leaves, as happens between the landing page's frames.
  const [open, setOpen] = useState(true);
  const [month, setMonth] = useState('2026-11');
  const [nickname, setNickname] = useState('林小穎');
  const [status, setStatus] = useState(
    '本週出差，訊息會晚點回覆，急事請直接撥我的手機',
  );

  return (
    <div className="sc-settings">
      <header className="sc-settings-header">
        <div>
          <h1 className="sc-settings-title">帳號設定</h1>
          <p className="sc-settings-subtitle">
            管理你的個人資料、通知方式與介面偏好。
          </p>
        </div>
        <div className="sc-settings-actions">
          <Button type="button" data-theme="default" data-size="lg">
            取消
          </Button>
          <SplitButton theme="primary" size="lg">
            <SplitButtonAction>儲存</SplitButtonAction>
            <SplitButtonSeparator />
            <SplitButtonTrigger aria-label="更多儲存選項" />
          </SplitButton>
        </div>
      </header>

      <Tabs defaultValue="profile">
        <TabsList aria-label="設定分類">
          <TabsTab value="profile">個人資料</TabsTab>
          <TabsTab value="notifications">通知</TabsTab>
          <TabsTab value="preferences">偏好</TabsTab>
        </TabsList>
        <TabsPanel value="profile" className="sc-settings-grid">
          <section data-slot="card">
            <div data-slot="card-header">
              <h2 data-slot="card-title">基本資料</h2>
            </div>
            <div
              data-slot="card-content"
              className="sc-settings-profile"
            >
              <FieldGroup>
                <Field name="displayName">
                  <FieldLabel>顯示名稱</FieldLabel>
                  <Input required defaultValue="林佳穎" />
                </Field>
                <Field name="region">
                  <FieldLabel>地區</FieldLabel>
                  <Select defaultValue="taipei">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent sideOffset={8}>
                      <SelectItem value="taipei">
                        <SelectItemText>台北</SelectItemText>
                      </SelectItem>
                      <SelectItem value="taichung">
                        <SelectItemText>台中</SelectItemText>
                      </SelectItem>
                      <SelectItem value="kaohsiung">
                        <SelectItemText>高雄</SelectItemText>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field
                  name="weeklyHours"
                  className="sc-settings-hours"
                >
                  <FieldLabel>每週工時</FieldLabel>
                  <NumberInput defaultValue={40} min={0} max={60}>
                    <NumberInputGroup>
                      <NumberInputControl />
                      <NumberInputIncrement aria-label="增加" />
                      <NumberInputDecrement aria-label="減少" />
                    </NumberInputGroup>
                  </NumberInput>
                </Field>
                <Field name="bio">
                  <FieldLabel>自我介紹</FieldLabel>
                  <Textarea
                    rows={3}
                    defaultValue="前端工程師，負責設計系統與元件庫。"
                  />
                </Field>
              </FieldGroup>

              <Field name="startDate">
                <FieldLabel>到職日</FieldLabel>
                <DatePicker
                  defaultValue="2026-11-02"
                  today="2026-11-27"
                  locale="zh-TW"
                  weekStartsOn={0}
                  weekdayFormat="narrow"
                  month={month}
                  onMonthChange={setMonth}
                  open={open}
                  onOpenChange={(next, details) => {
                    if (
                      !next &&
                      (details.reason === 'focus-out' ||
                        details.reason === 'window-blur')
                    )
                      return;
                    setOpen(next);
                  }}
                >
                  <div data-slot="date-picker-field">
                    <DatePickerInput onClick={() => setOpen(true)} />
                    <DatePickerClear aria-label="清除日期" />
                    <DatePickerTrigger aria-label="選擇日期" />
                  </div>
                  <DatePickerContent
                    anchor={DATE_FIELD}
                    sideOffset={8}
                    align="end"
                    aria-label="選擇到職日"
                  >
                    <div data-slot="calendar-header">
                      <span data-slot="calendar-nav">
                        <button
                          type="button"
                          data-slot="calendar-previous-year"
                          aria-label="上一年"
                          onClick={() =>
                            setMonth(addMonths(month, -12))
                          }
                        />
                        {/* Empty: VD draws the arrows, so drop the default ‹ and ›. */}
                        <CalendarPrevious aria-label="上個月">
                          {''}
                        </CalendarPrevious>
                      </span>
                      <CalendarHeading />
                      <span data-slot="calendar-nav">
                        <CalendarNext aria-label="下個月">
                          {''}
                        </CalendarNext>
                        <button
                          type="button"
                          data-slot="calendar-next-year"
                          aria-label="下一年"
                          onClick={() =>
                            setMonth(addMonths(month, 12))
                          }
                        />
                      </span>
                    </div>
                    <CalendarGrid>
                      <CalendarWeekdays>
                        {(index) => <CalendarWeekday index={index} />}
                      </CalendarWeekdays>
                      <CalendarWeeks>
                        {(cell) => (
                          <CalendarDay value={cell.date}>
                            {Number(cell.date.slice(8))}
                          </CalendarDay>
                        )}
                      </CalendarWeeks>
                    </CalendarGrid>
                  </DatePickerContent>
                </DatePicker>
              </Field>
            </div>
          </section>

          <div className="sc-settings-side">
            <div
              data-slot="alert"
              role="status"
              className="sc-settings-alert"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle
                  cx="10"
                  cy="10"
                  r="8.35"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <path
                  d="M10 5.5v5.25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <circle
                  cx="10"
                  cy="13.75"
                  r="0.9"
                  fill="currentColor"
                />
              </svg>
              <p data-slot="alert-description">
                信箱尚未驗證，部分通知可能收不到。
              </p>
            </div>

            <section data-slot="card" className="sc-settings-card">
              <div data-slot="card-header">
                <h2 data-slot="card-title">通知與偏好</h2>
              </div>
              <div data-slot="card-content">
                <FieldGroup>
                  <Field data-orientation="horizontal">
                    <FieldLabel>每週摘要</FieldLabel>
                    <Switch defaultChecked>
                      <SwitchThumb />
                    </Switch>
                  </Field>
                  <Field>
                    <FieldLabel>通知管道</FieldLabel>
                    <CheckboxGroup
                      defaultValue={['email', 'push']}
                      className="sc-settings-row"
                    >
                      <label data-slot="choice">
                        <Checkbox value="email">
                          <CheckboxIndicator />
                        </Checkbox>
                        電子郵件
                      </label>
                      <label data-slot="choice">
                        <Checkbox value="sms">
                          <CheckboxIndicator />
                        </Checkbox>
                        簡訊
                      </label>
                      <label data-slot="choice">
                        <Checkbox value="push">
                          <CheckboxIndicator />
                        </Checkbox>
                        推播
                      </label>
                    </CheckboxGroup>
                  </Field>
                  <Field>
                    <FieldLabel>摘要頻率</FieldLabel>
                    <RadioGroup
                      defaultValue="weekly"
                      className="sc-settings-row"
                    >
                      <label data-slot="choice">
                        <Radio value="daily">
                          <RadioIndicator />
                        </Radio>
                        每天
                      </label>
                      <label data-slot="choice">
                        <Radio value="weekly">
                          <RadioIndicator />
                        </Radio>
                        每週
                      </label>
                      <label data-slot="choice">
                        <Radio value="monthly">
                          <RadioIndicator />
                        </Radio>
                        每月
                      </label>
                    </RadioGroup>
                  </Field>
                  <Separator />
                  <Field data-orientation="horizontal">
                    <FieldLabel>主題</FieldLabel>
                    <SegmentedControl
                      aria-label="主題"
                      defaultValue="light"
                    >
                      <SegmentedControlItem value="light">
                        淺色
                      </SegmentedControlItem>
                      <SegmentedControlItem value="dark">
                        深色
                      </SegmentedControlItem>
                      <SegmentedControlItem value="system">
                        跟隨系統
                      </SegmentedControlItem>
                    </SegmentedControl>
                  </Field>
                  <Field
                    data-orientation="horizontal"
                    className="sc-settings-font"
                  >
                    <FieldLabel>字級</FieldLabel>
                    <Slider
                      defaultValue={14}
                      min={12}
                      max={20}
                      aria-label="字級"
                    >
                      <SliderControl>
                        <SliderTrack>
                          <SliderIndicator />
                          <SliderThumb />
                        </SliderTrack>
                      </SliderControl>
                    </Slider>
                  </Field>
                </FieldGroup>
              </div>
            </section>
          </div>
          <section data-slot="card" className="sc-settings-account">
            <div data-slot="card-header">
              <h2 data-slot="card-title">帳號與聯絡</h2>
            </div>
            <div data-slot="card-content">
              <FieldGroup className="sc-settings-account-fields">
                <Field name="email">
                  <FieldLabel>公司信箱</FieldLabel>
                  <InputGroup>
                    <span data-slot="input-group-addon">
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path
                          d="M4.65 4.65h10.7a1.5 1.5 0 0 1 1.5 1.5v7.7a1.5 1.5 0 0 1-1.5 1.5H4.65a1.5 1.5 0 0 1-1.5-1.5v-7.7a1.5 1.5 0 0 1 1.5-1.5ZM3.5 5.75 10 10.6l6.5-4.85"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <Input
                      type="email"
                      defaultValue="jiaying.lin@vittal.design"
                    />
                  </InputGroup>
                  <FieldDescription>
                    <span
                      data-slot="spinner"
                      role="status"
                      aria-label="檢查中"
                    />
                    正在檢查信箱是否可用…
                  </FieldDescription>
                </Field>
                <Field name="profileUrl">
                  <FieldLabel>個人頁面</FieldLabel>
                  <InputGroup>
                    <Input
                      readOnly
                      defaultValue="vittal.design/u/jiaying"
                    />
                    <span
                      data-slot="input-group-addon"
                      data-align="inline-end"
                    >
                      <Button
                        type="button"
                        data-variant="text"
                        data-size="icon-md"
                        aria-label="複製連結"
                      >
                        <svg
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                          data-icon="inline-start"
                        >
                          <path
                            d="M8.65 7.15h6.7a1.5 1.5 0 0 1 1.5 1.5v6.7a1.5 1.5 0 0 1-1.5 1.5h-6.7a1.5 1.5 0 0 1-1.5-1.5v-6.7a1.5 1.5 0 0 1 1.5-1.5ZM12.85 7.15v-2.5a1.5 1.5 0 0 0-1.5-1.5h-6.7a1.5 1.5 0 0 0-1.5 1.5v6.7a1.5 1.5 0 0 0 1.5 1.5h2.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Button>
                    </span>
                  </InputGroup>
                </Field>
                <Field
                  name="nickname"
                  invalid={count(nickname) > LIMIT}
                >
                  <FieldLabel>暱稱</FieldLabel>
                  <InputGroup>
                    <Input
                      value={nickname}
                      onValueChange={setNickname}
                    />
                  </InputGroup>
                  <FieldDescription>
                    顯示在留言與提及中。
                  </FieldDescription>
                  <div
                    data-slot="input-count"
                    data-invalid={
                      count(nickname) > LIMIT ? '' : undefined
                    }
                  >
                    {count(nickname)}/{LIMIT}
                  </div>
                </Field>
                <Field name="status" invalid={count(status) > LIMIT}>
                  <FieldLabel>狀態訊息</FieldLabel>
                  <InputGroup>
                    <Input value={status} onValueChange={setStatus} />
                    <InputClear aria-label="清除狀態訊息" />
                  </InputGroup>
                  <div
                    data-slot="input-count"
                    data-invalid={
                      count(status) > LIMIT ? '' : undefined
                    }
                  >
                    {count(status)}/{LIMIT}
                  </div>
                </Field>
                <Field name="commuteAllowance">
                  <FieldLabel>每月交通補助</FieldLabel>
                  <InputGroup>
                    <Input inputMode="numeric" defaultValue="2000" />
                    <span data-slot="input-group-text">元</span>
                  </InputGroup>
                </Field>
              </FieldGroup>
            </div>
            <div data-slot="card-footer">
              <Button
                type="button"
                data-theme="default"
                disabled
                aria-busy="true"
              >
                <span
                  data-slot="spinner"
                  data-icon="inline-start"
                  role="status"
                  aria-label="寄送中"
                />
                寄送驗證信
              </Button>
            </div>
          </section>
          <section data-slot="card" className="sc-settings-members">
            <div data-slot="card-header">
              <h2 data-slot="card-title">團隊成員</h2>
            </div>
            <div data-slot="table-container">
              <table
                data-slot="table"
                data-variant="grid"
                className="sc-settings-members-table"
              >
                <thead data-slot="table-header">
                  <tr data-slot="table-row">
                    <th data-slot="table-head" data-pinned="left">
                      <Checkbox
                        defaultChecked="indeterminate"
                        aria-label="全選成員"
                      >
                        <CheckboxIndicator />
                      </Checkbox>
                    </th>
                    <th data-slot="table-head" aria-sort="ascending">
                      <button
                        type="button"
                        data-slot="data-table-column-header"
                        data-sort="asc"
                      >
                        姓名
                      </button>
                      <span
                        data-slot="data-table-resize-handle"
                        role="separator"
                        aria-orientation="vertical"
                        aria-label="調整姓名欄寬"
                      />
                    </th>
                    <th
                      data-slot="table-head"
                      className="sc-settings-col-role"
                    >
                      角色
                    </th>
                    <th
                      data-slot="table-head"
                      className="sc-settings-col-date"
                    >
                      <button
                        type="button"
                        data-slot="data-table-column-header"
                      >
                        加入日期
                      </button>
                    </th>
                    <th
                      data-slot="table-head"
                      className="sc-settings-col-access"
                    >
                      管理權限
                    </th>
                    <th
                      data-slot="table-head"
                      data-pinned="right"
                      aria-label="操作"
                    />
                  </tr>
                </thead>
                <tbody data-slot="table-body">
                  {MEMBER_GROUPS.map((group) => (
                    <Fragment key={group.name}>
                      <tr
                        data-slot="data-table-group-row"
                        data-depth="0"
                      >
                        <td data-slot="table-cell" colSpan={6}>
                          <div>
                            <Checkbox
                              defaultChecked={group.checked}
                              aria-label={`選取 ${group.name}`}
                            >
                              <CheckboxIndicator />
                            </Checkbox>
                            <Button
                              type="button"
                              data-variant="text"
                              aria-expanded="true"
                              aria-label={`收合 ${group.name}`}
                            />
                            {group.name}
                            <span>共 {group.members.length} 筆</span>
                          </div>
                        </td>
                      </tr>
                      {group.members.map((member) => (
                        <MemberRow
                          key={member.name}
                          member={member}
                        />
                      ))}
                    </Fragment>
                  ))}
                  <tr data-slot="data-table-add-row">
                    <td data-slot="table-cell" colSpan={6}>
                      <Button type="button" data-variant="text">
                        <svg
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                          data-icon="inline-start"
                        >
                          <path
                            d="M10 4.5v11M4.5 10h11"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                          />
                        </svg>
                        新增項目
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </TabsPanel>
      </Tabs>
    </div>
  );
}
