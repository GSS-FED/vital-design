'use client';

import {
  Combobox,
  ComboboxContent,
  ComboboxHeader,
  ComboboxItem,
  ComboboxItemCheck,
  ComboboxItemText,
  ComboboxList,
  ComboboxSearchBar,
  ComboboxTrigger,
  ComboboxValue,
} from '@/components/combobox/Combobox';
import { Field, FieldLabel } from '@/components/field/Field';
import { useState } from 'react';

type Option = {
  label: string;
  value: string;
};

const countries: Option[] = [
  { label: 'Australia', value: 'au' },
  { label: 'Brazil', value: 'br' },
  { label: 'Canada', value: 'ca' },
  { label: 'China', value: 'cn' },
  { label: 'France', value: 'fr' },
  { label: 'Germany', value: 'de' },
  { label: 'Hong Kong', value: 'hk' },
  { label: 'India', value: 'in' },
  { label: 'Indonesia', value: 'id' },
  { label: 'Italy', value: 'it' },
  { label: 'Japan', value: 'jp' },
  { label: 'Malaysia', value: 'my' },
  { label: 'Mexico', value: 'mx' },
  { label: 'Netherlands', value: 'nl' },
  { label: 'New Zealand', value: 'nz' },
  { label: 'Philippines', value: 'ph' },
  { label: 'Singapore', value: 'sg' },
  { label: 'South Korea', value: 'kr' },
  { label: 'Spain', value: 'es' },
  { label: 'Taiwan', value: 'tw' },
  { label: 'Thailand', value: 'th' },
  { label: 'United Kingdom', value: 'gb' },
  { label: 'United States', value: 'us' },
  { label: 'Vietnam', value: 'vn' },
];

export function ComboboxExample() {
  const [value, setValue] = useState<Option | null>(null);

  return (
    <Field className="w-60">
      <FieldLabel htmlFor="combobox-country">Country</FieldLabel>
      <Combobox
        autoHighlight
        items={countries}
        itemToStringLabel={(item: Option | null) => item?.label ?? ''}
        itemToStringValue={(item: Option | null) => item?.value ?? ''}
        value={value}
        onValueChange={setValue}
      >
        <ComboboxTrigger id="combobox-country">
          <ComboboxValue placeholder="Select a country" />
        </ComboboxTrigger>
        <ComboboxContent emptyText="No results">
          <ComboboxHeader>
            <ComboboxSearchBar placeholder="Search countries" />
          </ComboboxHeader>
          <ComboboxList>
            {(item: Option) => (
              <ComboboxItem key={item.value} value={item}>
                <ComboboxItemText>{item.label}</ComboboxItemText>
                <ComboboxItemCheck />
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
