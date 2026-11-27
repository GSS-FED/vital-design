/*
 * Option 1 contract check: the consumer brings its own @ui-sdk binding and
 * only adds @fed/vital-contract's tokens.css + styles.css. The same settings
 * screen rendered with @ui-sdk/react, @ui-sdk/web and @ui-sdk/svelte must
 * produce the same computed styles on every data-slot the contract styles.
 */
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import {
  DatePicker,
  DatePickerInput,
  DatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import { Field, FieldLabel } from '@ui-sdk/react/field';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@ui-sdk/react/number-input';
import {
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@ui-sdk/react/pagination';
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
} from '@ui-sdk/react/progress';
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio';
import {
  SegmentedControl,
  SegmentedControlIndicator,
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
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from '@ui-sdk/react/slider';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs';
import { Textarea } from '@ui-sdk/react/textarea';
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle';
import '@ui-sdk/web/avatar';
import '@ui-sdk/web/button';
import '@ui-sdk/web/checkbox';
import '@ui-sdk/web/date-picker';
import '@ui-sdk/web/field';
import '@ui-sdk/web/input';
import '@ui-sdk/web/number-input';
import '@ui-sdk/web/pagination';
import '@ui-sdk/web/progress';
import '@ui-sdk/web/radio';
import '@ui-sdk/web/segmented-control';
import '@ui-sdk/web/select';
import '@ui-sdk/web/slider';
import '@ui-sdk/web/switch';
import '@ui-sdk/web/tabs';
import '@ui-sdk/web/toggle';
import { describe, expect, test } from 'vitest';
import { render as renderReact } from 'vitest-browser-react';
import { render as renderSvelte } from 'vitest-browser-svelte';
import {
  SplitButton,
  SplitButtonAction,
  SplitButtonSeparator,
  SplitButtonTrigger,
} from './bindings/split-button-react';
import '../demo/screen.css';
import { NotificationSettings as ReactNotificationSettings } from '../demo/react/NotificationSettings';
import SvelteNotificationSettings from '../demo/svelte/NotificationSettings.svelte';
import webNotificationSettings from '../demo/web/NotificationSettings.html?raw';
import './bindings/split-button-web';
import SvelteSettingsScreen from './fixtures/SettingsScreen.svelte';
import './tailwind-coexistence.css';

function ReactSettingsScreen() {
  return (
    <div className="screen">
      <div data-case="field">
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input required defaultValue="team@vital.design" />
        </Field>
      </div>

      <div data-case="switch">
        <Switch aria-label="Weekly digest" defaultChecked>
          <SwitchThumb />
        </Switch>
      </div>

      <div data-case="select">
        <Select defaultValue="taipei">
          <SelectTrigger aria-label="Region">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="taipei">
              <SelectItemText>Taipei</SelectItemText>
            </SelectItem>
            <SelectItem value="tokyo">
              <SelectItemText>Tokyo</SelectItemText>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div data-case="btn-primary">
        <Button data-theme="primary" data-size="lg">
          Save
        </Button>
      </div>

      <div data-case="btn-default">
        <Button data-theme="default">Cancel</Button>
      </div>

      <div data-case="checkbox">
        <label data-slot="choice">
          <Checkbox defaultChecked>
            <CheckboxIndicator />
          </Checkbox>
          Accept terms
        </label>
      </div>

      <div data-case="radio">
        <RadioGroup defaultValue="a" aria-label="Tier">
          <label data-slot="choice">
            <Radio value="a">
              <RadioIndicator />
            </Radio>
            Option A
          </label>
          <label data-slot="choice">
            <Radio value="b">
              <RadioIndicator />
            </Radio>
            Option B
          </label>
        </RadioGroup>
      </div>

      <div data-case="tabs">
        <Tabs defaultValue="one">
          <TabsList data-bordered="" aria-label="Sections">
            <TabsTab value="one">One</TabsTab>
            <TabsTab value="two">Two</TabsTab>
          </TabsList>
        </Tabs>
      </div>

      <div data-case="textarea">
        <Textarea aria-label="Notes" defaultValue="Notes" />
      </div>

      <div data-case="split">
        <SplitButton theme="primary" size="lg">
          <SplitButtonAction>Publish</SplitButtonAction>
          <SplitButtonSeparator />
          <SplitButtonTrigger />
        </SplitButton>
      </div>

      <div data-case="number-input">
        <NumberInput defaultValue={12}>
          <NumberInputGroup>
            <NumberInputControl aria-label="Quantity" />
            <NumberInputIncrement aria-label="Increase" />
            <NumberInputDecrement aria-label="Decrease" />
          </NumberInputGroup>
        </NumberInput>
      </div>

      <div data-case="chips">
        <ToggleGroup multiple defaultValue={['a']} data-variant="chips">
          <Toggle value="a">Urgent</Toggle>
          <Toggle value="b">Mine</Toggle>
        </ToggleGroup>
      </div>

      <div data-case="avatar">
        <Avatar data-size="sm" data-color="blue">
          <AvatarFallback>VD</AvatarFallback>
        </Avatar>
      </div>

      <div data-case="pagination">
        <Pagination pageCount={3} defaultPage={2}>
          <PaginationList>
            <PaginationItem><PaginationPrevious /></PaginationItem>
            <PaginationItem><PaginationLink page={1} /></PaginationItem>
            <PaginationItem><PaginationLink page={2} /></PaginationItem>
            <PaginationItem><PaginationNext /></PaginationItem>
          </PaginationList>
        </Pagination>
      </div>

      <div data-case="search">
        <InputGroup data-variant="search-primary">
          <Input aria-label="Search" defaultValue="Forms" />
          <InputClear aria-label="Clear" />
        </InputGroup>
      </div>

      <div data-case="progress">
        <Progress value={80} data-status="warning">
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
          <ProgressLabel>Connection lost</ProgressLabel>
        </Progress>
      </div>

      <div data-case="date">
        <DatePicker defaultValue="2026-11-18">
          <div data-slot="date-picker-field">
            <DatePickerInput aria-label="Date" />
            <DatePickerTrigger aria-label="Open calendar" />
          </div>
        </DatePicker>
      </div>

      <div data-case="segmented">
        <SegmentedControl aria-label="View" defaultValue="a">
          <SegmentedControlIndicator />
          <SegmentedControlItem value="a">All</SegmentedControlItem>
          <SegmentedControlItem value="b">Mine</SegmentedControlItem>
        </SegmentedControl>
      </div>

      <div data-case="slider">
        <Slider defaultValue={50} aria-label="Volume">
          <SliderControl>
            <SliderTrack>
              <SliderIndicator />
              <SliderThumb />
            </SliderTrack>
          </SliderControl>
        </Slider>
      </div>
    </div>
  );
}

// @ui-sdk/web wraps native controls: data-* variants go on the inner element
// that receives data-slot (see the package README).
const WEB_SETTINGS_SCREEN = `
  <div class="screen">
    <div data-case="field">
      <ui-field name="email">
        <ui-field-label>Email</ui-field-label>
        <ui-input><input required value="team@vital.design" /></ui-input>
      </ui-field>
    </div>

    <div data-case="switch">
      <ui-switch aria-label="Weekly digest" default-checked>
        <ui-switch-thumb></ui-switch-thumb>
      </ui-switch>
    </div>

    <div data-case="select">
      <ui-select default-value="taipei">
        <ui-select-trigger>
          <button type="button" aria-label="Region"><ui-select-value></ui-select-value></button>
        </ui-select-trigger>
        <ui-select-content>
          <ui-select-item value="taipei"><ui-select-item-text>Taipei</ui-select-item-text></ui-select-item>
          <ui-select-item value="tokyo"><ui-select-item-text>Tokyo</ui-select-item-text></ui-select-item>
        </ui-select-content>
      </ui-select>
    </div>

    <div data-case="btn-primary">
      <ui-button><button type="button" data-theme="primary" data-size="lg">Save</button></ui-button>
    </div>

    <div data-case="btn-default">
      <ui-button><button type="button" data-theme="default">Cancel</button></ui-button>
    </div>

    <div data-case="checkbox">
      <label data-slot="choice">
        <ui-checkbox default-checked><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
        Accept terms
      </label>
    </div>

    <div data-case="radio">
      <ui-radio-group default-value="a" aria-label="Tier">
        <label data-slot="choice"><ui-radio value="a"><ui-radio-indicator></ui-radio-indicator></ui-radio>Option A</label>
        <label data-slot="choice"><ui-radio value="b"><ui-radio-indicator></ui-radio-indicator></ui-radio>Option B</label>
      </ui-radio-group>
    </div>

    <div data-case="tabs">
      <ui-tabs default-value="one">
        <ui-tabs-list data-bordered="" aria-label="Sections">
          <ui-tabs-tab value="one"><button type="button">One</button></ui-tabs-tab>
          <ui-tabs-tab value="two"><button type="button">Two</button></ui-tabs-tab>
        </ui-tabs-list>
      </ui-tabs>
    </div>

    <div data-case="textarea">
      <ui-textarea><textarea aria-label="Notes">Notes</textarea></ui-textarea>
    </div>

    <div data-case="split">
      <vd-split-button theme="primary" size="lg">
        <vd-split-button-action><button type="button">Publish</button></vd-split-button-action>
        <vd-split-button-separator></vd-split-button-separator>
        <vd-split-button-trigger><button type="button"></button></vd-split-button-trigger>
      </vd-split-button>
    </div>

    <div data-case="number-input">
      <ui-number-input default-value="12">
        <ui-number-input-group>
          <ui-number-input-control><input aria-label="Quantity" /></ui-number-input-control>
          <ui-number-input-increment><button type="button" aria-label="Increase"></button></ui-number-input-increment>
          <ui-number-input-decrement><button type="button" aria-label="Decrease"></button></ui-number-input-decrement>
        </ui-number-input-group>
      </ui-number-input>
    </div>

    <div data-case="chips">
      <ui-toggle-group multiple default-value="a" data-variant="chips">
        <ui-toggle value="a"><button type="button">Urgent</button></ui-toggle>
        <ui-toggle value="b"><button type="button">Mine</button></ui-toggle>
      </ui-toggle-group>
    </div>

    <div data-case="avatar">
      <ui-avatar data-size="sm" data-color="blue"><ui-avatar-fallback>VD</ui-avatar-fallback></ui-avatar>
    </div>

    <div data-case="pagination">
      <ui-pagination page-count="3" default-page="2">
        <ui-pagination-list>
          <ui-pagination-item><ui-pagination-previous><button type="button"></button></ui-pagination-previous></ui-pagination-item>
          <ui-pagination-item><ui-pagination-link page="1"><button type="button"></button></ui-pagination-link></ui-pagination-item>
          <ui-pagination-item><ui-pagination-link page="2"><button type="button"></button></ui-pagination-link></ui-pagination-item>
          <ui-pagination-item><ui-pagination-next><button type="button"></button></ui-pagination-next></ui-pagination-item>
        </ui-pagination-list>
      </ui-pagination>
    </div>

    <div data-case="search">
      <ui-input-group data-variant="search-primary">
        <ui-input><input aria-label="Search" value="Forms" /></ui-input>
        <ui-input-clear><button type="button" aria-label="Clear"></button></ui-input-clear>
      </ui-input-group>
    </div>

    <div data-case="progress">
      <ui-progress value="80" data-status="warning">
        <ui-progress-track><ui-progress-indicator></ui-progress-indicator></ui-progress-track>
        <ui-progress-label>Connection lost</ui-progress-label>
      </ui-progress>
    </div>

    <div data-case="date">
      <ui-date-picker default-value="2026-11-18">
        <div data-slot="date-picker-field">
          <ui-date-picker-input><input aria-label="Date" /></ui-date-picker-input>
          <ui-date-picker-trigger><button type="button" aria-label="Open calendar"></button></ui-date-picker-trigger>
        </div>
      </ui-date-picker>
    </div>

    <div data-case="segmented">
      <ui-segmented-control aria-label="View" default-value="a">
        <ui-segmented-control-indicator></ui-segmented-control-indicator>
        <ui-segmented-control-item value="a">All</ui-segmented-control-item>
        <ui-segmented-control-item value="b">Mine</ui-segmented-control-item>
      </ui-segmented-control>
    </div>

    <div data-case="slider">
      <ui-slider default-value="50" aria-label="Volume">
        <ui-slider-control>
          <ui-slider-track><ui-slider-indicator></ui-slider-indicator><ui-slider-thumb></ui-slider-thumb></ui-slider-track>
        </ui-slider-control>
      </ui-slider>
    </div>
  </div>
`;

/** Each case and the data-slot parts inside it the contract styles. */
const CASES: Record<string, string[]> = {
  field: ['field-label', 'input'],
  switch: ['switch', 'switch-thumb'],
  select: ['select-trigger', 'select-value'],
  'btn-primary': ['button'],
  'btn-default': ['button'],
  checkbox: ['choice', 'checkbox', 'checkbox-indicator'],
  radio: ['radio-group', 'choice', 'radio', 'radio-indicator'],
  tabs: ['tabs-list', 'tabs-tab'],
  textarea: ['textarea'],
  'number-input': [
    'number-input-group',
    'number-input-control',
    'number-input-increment',
    'number-input-decrement',
  ],
  chips: ['toggle-group', 'toggle'],
  avatar: ['avatar', 'avatar-fallback'],
  pagination: ['pagination-list', 'pagination-previous', 'pagination-link'],
  search: ['input-group', 'input', 'input-clear'],
  progress: ['progress', 'progress-track', 'progress-indicator', 'progress-label'],
  date: ['date-picker-field', 'date-picker-input', 'date-picker-trigger'],
  segmented: ['segmented-control', 'segmented-control-item'],
  slider: ['slider-control', 'slider-track', 'slider-indicator', 'slider-thumb'],
  split: [
    'split-button',
    'split-button-action',
    'split-button-separator',
    'split-button-trigger',
  ],
};

const PROPERTIES = [
  'display',
  'width',
  'marginTop',
  'height',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'gap',
  'borderTopWidth',
  'borderTopColor',
  'borderBottomWidth',
  'borderBottomColor',
  'borderTopLeftRadius',
  'backgroundColor',
  'backgroundImage',
  'color',
  'fontSize',
  'lineHeight',
  'fontWeight',
  'boxShadow',
  'transform',
  'opacity',
] as const;

type Signature = Record<string, Record<string, string> | 'missing'>;

function signature(root: Element): Signature {
  const result: Signature = {};
  for (const [name, slots] of Object.entries(CASES)) {
    const caseEl = root.querySelector(`[data-case="${name}"]`);
    for (const slot of slots) {
      const el = caseEl?.querySelector(`[data-slot="${slot}"]`);
      const key = `${name} › ${slot}`;
      if (!el) {
        result[key] = 'missing';
        continue;
      }
      const style = getComputedStyle(el);
      result[key] = Object.fromEntries(
        PROPERTIES.map((property) => [property, style[property]]),
      );
    }
  }
  return result;
}

const frame = () => {
  const host = document.createElement('div');
  host.style.width = '320px';
  // Keep the screen away from the pointer's resting spot so no part renders in
  // its hover state.
  host.style.margin = '240px 0 0 240px';
  document.body.append(host);
  return host;
};
const settle = () => new Promise((resolve) => setTimeout(resolve, 100));

describe('@fed/vital-contract styles across @ui-sdk bindings', () => {
  test('React, Web Components and Svelte render the same settings screen identically', async () => {
    const reactHost = frame();
    const { unmount: unmountReact } = await renderReact(<ReactSettingsScreen />, {
      container: reactHost,
    });
    await settle();
    const react = signature(reactHost);
    await unmountReact();
    reactHost.remove();

    const webHost = frame();
    webHost.innerHTML = WEB_SETTINGS_SCREEN;
    await settle();
    const web = signature(webHost);
    webHost.remove();

    const svelteHost = frame();
    const { unmount: unmountSvelte } = await renderSvelte(SvelteSettingsScreen, {
      target: svelteHost,
    });
    await settle();
    const svelte = signature(svelteHost);
    await unmountSvelte();
    svelteHost.remove();

    // Every contract part exists in the reference rendering…
    expect(
      Object.entries(react).filter(([, value]) => value === 'missing'),
    ).toEqual([]);
    // …and the VD contract actually applied (not browser defaults).
    expect(react['switch › switch']).toMatchObject({ width: '52px' });
    expect(react['btn-primary › button']).toMatchObject({
      height: '32px',
      fontWeight: '500',
    });
    // Choice rows: control centered on the first 20px line, 8px from the label.
    expect(react['checkbox › checkbox']).toMatchObject({ marginTop: '2px' });
    expect(react['radio › choice']).toMatchObject({ gap: '8px' });
    expect(react['number-input › number-input-group']).toMatchObject({ height: '32px' });
    expect(react['chips › toggle']).toMatchObject({ height: '30px' });
    expect(react['avatar › avatar']).toMatchObject({ width: '32px' });
    expect(react['pagination › pagination-link']).toMatchObject({ height: '30px' });
    expect(react['search › input-group']).toMatchObject({ height: '36px' });
    expect(react['progress › progress-track']).toMatchObject({ height: '4px' });
    expect(react['date › date-picker-field']).toMatchObject({ height: '32px' });
    expect(react['segmented › segmented-control-item']).toMatchObject({ height: '32px' });
    expect(react['slider › slider-thumb']).toMatchObject({ width: '16px' });
    expect(react['split › split-button']).toMatchObject({
      height: '32px',
      fontWeight: '500',
    });

    expect(web).toEqual(react);
    expect(svelte).toEqual(react);
  });

  // The demos the docs page shows and embeds (demo/, apps/docs
  // /docs/experimental/ui-sdk): the code readers copy must render the
  // same in every framework too.
  test('the docs demo renders identically in React, Web Components and Svelte', async () => {
    // Every styled part on the screen, by slot and position.
    const slots = (root: Element) =>
      Object.fromEntries(
        [
          'field-group',
          'field',
          'field-label',
          'input',
          'switch',
          'switch-thumb',
          'select-trigger',
          'select-value',
          'button',
        ].flatMap((slot) =>
          [...root.querySelectorAll(`[data-slot="${slot}"]`)].map((el, index) => {
            const style = getComputedStyle(el);
            return [
              `${slot} ${index}`,
              Object.fromEntries(
                PROPERTIES.map((property) => [property, style[property]]),
              ),
            ];
          }),
        ),
      );

    const reactHost = frame();
    const { unmount: unmountReact } = await renderReact(<ReactNotificationSettings />, {
      container: reactHost,
    });
    await settle();
    const react = slots(reactHost);
    await unmountReact();
    reactHost.remove();

    const webHost = frame();
    webHost.innerHTML = webNotificationSettings;
    await settle();
    const web = slots(webHost);
    webHost.remove();

    const svelteHost = frame();
    const { unmount: unmountSvelte } = await renderSvelte(SvelteNotificationSettings, {
      target: svelteHost,
    });
    await settle();
    const svelte = slots(svelteHost);
    await unmountSvelte();
    svelteHost.remove();

    expect(Object.keys(react)).toEqual(
      expect.arrayContaining(['field 2', 'switch-thumb 0', 'select-value 0', 'button 1']),
    );
    expect(web).toEqual(react);
    expect(svelte).toEqual(react);
  });
});
