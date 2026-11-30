'use client';

import {
  Field,
  FieldDescription,
  FieldLabel,
} from '@/components/field/Field';
import { Textarea } from '@/components/textarea/Textarea';
import { useState } from 'react';

export function TextareaExample() {
  const [text, setText] = useState('');

  return (
    <Field className="w-112.5">
      <FieldLabel htmlFor="textarea-feedback">Feedback</FieldLabel>
      <Textarea
        id="textarea-feedback"
        placeholder="Tell us what you think..."
        value={text}
        onChange={(event) => setText(event.currentTarget.value)}
      />
      <FieldDescription>
        Your feedback goes to the product team.
      </FieldDescription>
    </Field>
  );
}
