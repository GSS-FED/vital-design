'use client';

import { Field, FieldLabel } from '@/components/field/Field';
import { Switch } from '@/components/switch/Switch';
import { useState } from 'react';

export function SwitchExample() {
  const [checked, setChecked] = useState(false);

  return (
    <Field orientation="horizontal" className="w-fit items-center">
      <FieldLabel htmlFor="switch-notifications">
        Email notifications
      </FieldLabel>
      <Switch
        id="switch-notifications"
        checked={checked}
        onCheckedChange={setChecked}
      />
    </Field>
  );
}
