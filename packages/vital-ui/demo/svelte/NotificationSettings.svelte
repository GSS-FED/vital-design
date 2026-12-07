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
