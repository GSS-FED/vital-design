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
