'use client';

import { Field } from '@/components/field/Field';
import {
  Select,
  SelectContent,
  SelectFieldLabel,
  SelectItem,
  SelectItemCheck,
  SelectItemText,
  SelectTrigger,
} from '@/components/select/Select';
import { useState } from 'react';

const languages = [
  { label: 'English', value: 'en' },
  { label: 'Traditional Chinese', value: 'zh-TW' },
  { label: 'Simplified Chinese', value: 'zh-CN' },
  { label: 'Japanese', value: 'ja' },
  { label: 'Korean', value: 'ko' },
  { label: 'French', value: 'fr' },
  { label: 'German', value: 'de' },
  { label: 'Spanish', value: 'es' },
];

export function SelectExample() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <Field className="w-60">
      <Select
        items={languages}
        value={value}
        onValueChange={setValue}
      >
        <SelectFieldLabel>Language</SelectFieldLabel>
        <SelectTrigger placeholder="Select a language" />
        <SelectContent>
          {languages.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              <SelectItemText>{item.label}</SelectItemText>
              <SelectItemCheck />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
