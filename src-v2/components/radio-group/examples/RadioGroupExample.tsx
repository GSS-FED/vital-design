'use client';

import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/field/Field';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/radio-group/RadioGroup';
import { useState } from 'react';

const options = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Never', value: 'never' },
];

export function RadioGroupExample() {
  const [value, setValue] = useState('weekly');

  return (
    <FieldSet>
      <FieldLegend variant="label">
        Notification frequency
      </FieldLegend>
      <RadioGroup
        className="flex w-auto flex-wrap gap-4"
        value={value}
        onValueChange={setValue}
      >
        {options.map((option) => (
          <Field
            key={option.value}
            orientation="horizontal"
            className="w-auto"
          >
            <RadioGroupItem
              id={`radio-${option.value}`}
              value={option.value}
            />
            <FieldLabel htmlFor={`radio-${option.value}`}>
              {option.label}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}
