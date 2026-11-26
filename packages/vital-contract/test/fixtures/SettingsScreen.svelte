<!--
  The cross-framework settings screen, written with @ui-sdk/svelte.
  Keep it in step with ReactSettingsScreen and WEB_SETTINGS_SCREEN in
  test/cross-framework.test.tsx: same cases, same props, same text.
-->
<script lang="ts">
  import { Avatar, AvatarFallback } from '@ui-sdk/svelte/avatar';
  import { Button } from '@ui-sdk/svelte/button';
  import { Checkbox, CheckboxIndicator } from '@ui-sdk/svelte/checkbox';
  import { Field, FieldLabel } from '@ui-sdk/svelte/field';
  import { Input } from '@ui-sdk/svelte/input';
  import {
    NumberInput,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputGroup,
    NumberInputIncrement,
  } from '@ui-sdk/svelte/number-input';
  import {
    Pagination,
    PaginationItem,
    PaginationLink,
    PaginationList,
    PaginationNext,
    PaginationPrevious,
  } from '@ui-sdk/svelte/pagination';
  import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/svelte/radio';
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectItemText,
    SelectTrigger,
    SelectValue,
  } from '@ui-sdk/svelte/select';
  import { Switch, SwitchThumb } from '@ui-sdk/svelte/switch';
  import { Tabs, TabsList, TabsTab } from '@ui-sdk/svelte/tabs';
  import { Textarea } from '@ui-sdk/svelte/textarea';
  import { Toggle, ToggleGroup } from '@ui-sdk/svelte/toggle';
  import {
    SplitButton,
    SplitButtonAction,
    SplitButtonSeparator,
    SplitButtonTrigger,
  } from '../bindings/split-button-svelte';
</script>

<div class="screen">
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
        <SelectItem value="taipei"><SelectItemText>Taipei</SelectItemText></SelectItem>
        <SelectItem value="tokyo"><SelectItemText>Tokyo</SelectItemText></SelectItem>
      </SelectContent>
    </Select>
  </div>

  <div data-case="btn-primary">
    <Button data-theme="primary" data-size="lg">Save</Button>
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
      <label data-slot="choice"><Radio value="a"><RadioIndicator /></Radio>Option A</label>
      <label data-slot="choice"><Radio value="b"><RadioIndicator /></Radio>Option B</label>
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
</div>
