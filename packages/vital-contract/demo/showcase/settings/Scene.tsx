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
import { Field, FieldGroup, FieldLabel } from '@ui-sdk/react/field';
import { Input } from '@ui-sdk/react/input';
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
import { useState } from 'react';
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

export default function Scene() {
  // The calendar starts open (so the showcase shows it) and stays open when
  // focus or the window leaves, as happens between the landing page's frames.
  const [open, setOpen] = useState(true);
  const [month, setMonth] = useState('2026-11');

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
        </TabsPanel>
      </Tabs>
    </div>
  );
}
