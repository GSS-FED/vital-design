'use client';

import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteIcon,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteTrigger,
} from '@/components/autocomplete/Autocomplete';
import {
  Field,
  FieldDescription,
  FieldLabel,
} from '@/components/field/Field';

type Tag = {
  id: string;
  value: string;
};

const tags: Tag[] = [
  { id: 't1', value: 'feature' },
  { id: 't2', value: 'fix' },
  { id: 't3', value: 'bug' },
  { id: 't4', value: 'docs' },
  { id: 't5', value: 'internal' },
  { id: 't6', value: 'mobile' },
  { id: 'c-autocomplete', value: 'component: autocomplete' },
  { id: 'c-combobox', value: 'component: combobox' },
  { id: 'c-select', value: 'component: select' },
  { id: 'c-toast', value: 'component: toast' },
  { id: 'c-tooltip', value: 'component: tooltip' },
];

export function AutocompleteExample() {
  return (
    <Field className="w-80">
      <FieldLabel htmlFor="autocomplete-tags">Tags</FieldLabel>
      <Autocomplete<Tag>
        items={tags}
        itemToStringValue={(tag) => tag.value}
        openOnInputClick
      >
        <AutocompleteInputGroup>
          <AutocompleteIcon />
          <AutocompleteInput
            id="autocomplete-tags"
            placeholder="e.g. feature"
          />
          <AutocompleteClear />
          <AutocompleteTrigger />
        </AutocompleteInputGroup>
        <AutocompleteContent emptyText="No tags found.">
          {(tag: Tag) => (
            <AutocompleteItem key={tag.id} value={tag}>
              <AutocompleteItemText>{tag.value}</AutocompleteItemText>
            </AutocompleteItem>
          )}
        </AutocompleteContent>
      </Autocomplete>
      <FieldDescription>
        Type any tag, or pick one from the suggestions.
      </FieldDescription>
    </Field>
  );
}
