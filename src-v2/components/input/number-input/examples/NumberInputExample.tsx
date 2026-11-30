'use client';

import {
  Field,
  FieldDescription,
  FieldLabel,
} from '@/components/field/Field';
import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
  NumberInputSteppers,
} from '@/components/input/number-input/NumberInput';
import { useState } from 'react';

export function NumberInputExample() {
  const [value, setValue] = useState<number | null>(1);

  return (
    <Field className="w-60">
      <FieldLabel htmlFor="number-input-quantity">
        Quantity
      </FieldLabel>
      <NumberInput
        id="number-input-quantity"
        min={1}
        max={99}
        allowWheelScrub
        value={value}
        onValueChange={setValue}
      >
        <NumberInputGroup>
          <NumberInputControl />
          <NumberInputSteppers />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription>
        Enter a number from 1 to 99.
      </FieldDescription>
    </Field>
  );
}
