'use client';

import {
  Field,
  FieldDescription,
  FieldLabel,
} from '@/components/field/Field';
import { Input } from '@/components/input/input/Input';
import { useState } from 'react';

export function InputExample() {
  const [value, setValue] = useState('');

  return (
    <Field className="w-112.5">
      <FieldLabel htmlFor="input-project-name">
        Project name
      </FieldLabel>
      <Input
        id="input-project-name"
        placeholder="e.g. Website redesign"
        value={value}
        onValueChange={setValue}
      />
      <FieldDescription>
        Everyone in your workspace can see this name.
      </FieldDescription>
    </Field>
  );
}
