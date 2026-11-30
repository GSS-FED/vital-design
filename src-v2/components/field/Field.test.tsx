import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from './Field';

it('renders the field compound slots', () => {
  render(
    <Field>
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <input id="email" />
      <FieldDescription>Used for account alerts.</FieldDescription>
    </Field>,
  );

  const field = screen.getByRole('group');
  const label = screen.getByText('Email');
  const description = screen.getByText('Used for account alerts.');

  expect(field).toHaveAttribute('data-slot', 'field');
  expect(field).toHaveAttribute('data-orientation', 'vertical');
  expect(field).toHaveClass('flex-col', 'gap-1');
  expect(label).toHaveAttribute('data-slot', 'field-label');
  expect(label).toHaveClass('font-normal', 'leading-5');
  expect(description).toHaveAttribute(
    'data-slot',
    'field-description',
  );
  expect(description).toHaveClass('text-xs', 'leading-4');
  expect(description).toHaveClass('text-grayscale-opacity-600');
  expect(screen.getByLabelText('Email')).toHaveAttribute(
    'id',
    'email',
  );
});

it('supports horizontal and responsive orientations', () => {
  const { rerender } = render(
    <Field orientation="horizontal" data-testid="field" />,
  );

  expect(screen.getByTestId('field')).toHaveAttribute(
    'data-orientation',
    'horizontal',
  );
  expect(screen.getByTestId('field')).toHaveClass(
    'flex-row',
    'items-start',
    'gap-2',
    // Label-column rows (FieldLabel + FieldContent): fixed label, aligned to the control height.
    'has-[>[data-slot=field-content]]:[&>[data-slot=field-label]]:flex-none',
    'has-[>[data-slot=field-content]]:[&>[data-slot=field-label]]:min-h-8',
  );

  rerender(<Field orientation="responsive" data-testid="field" />);

  expect(screen.getByTestId('field')).toHaveAttribute(
    'data-orientation',
    'responsive',
  );
  expect(screen.getByTestId('field')).toHaveClass(
    '@md/field-group:flex-row',
  );
});

it('renders fieldset, legend, group, content, and title slots', () => {
  render(
    <FieldSet>
      <FieldLegend variant="label">Profile</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldContent data-testid="field-content">
            <FieldTitle>Display name</FieldTitle>
          </FieldContent>
        </Field>
      </FieldGroup>
    </FieldSet>,
  );

  expect(screen.getByText('Profile')).toHaveAttribute(
    'data-slot',
    'field-legend',
  );
  expect(screen.getByText('Profile')).toHaveAttribute(
    'data-variant',
    'label',
  );
  expect(screen.getByText('Display name')).toHaveAttribute(
    'data-slot',
    'field-title',
  );
  expect(screen.getByTestId('field-content')).toHaveClass('gap-1');
});

it('renders a separator with optional content', () => {
  render(<FieldSeparator>or</FieldSeparator>);

  expect(screen.getByText('or')).toHaveAttribute(
    'data-slot',
    'field-separator-content',
  );
  expect(screen.getByRole('separator')).toHaveAttribute(
    'data-slot',
    'separator',
  );
});

it('renders field errors from children or unique error messages', () => {
  const { rerender } = render(<FieldError>Required</FieldError>);

  expect(screen.getByRole('alert')).toHaveTextContent('Required');

  rerender(
    <FieldError
      errors={[
        { message: 'Required' },
        { message: 'Required' },
        { message: 'Must be an email' },
      ]}
    />,
  );

  expect(screen.getByRole('alert')).toHaveTextContent('Required');
  expect(screen.getByRole('alert')).toHaveTextContent(
    'Must be an email',
  );
  expect(screen.getAllByText('Required')).toHaveLength(1);
});

it('does not render an empty error', () => {
  const { container } = render(<FieldError errors={[]} />);

  expect(container).toBeEmptyDOMElement();
});

it('spaces checkbox group options 16px apart, like radio groups', () => {
  render(
    <FieldGroup data-slot="checkbox-group" data-testid="group" />,
  );
  const group = screen.getByTestId('group');

  expect(group).toHaveAttribute('data-slot', 'checkbox-group');
  expect(group).toHaveClass('data-[slot=checkbox-group]:gap-4');
  expect(group).not.toHaveClass('data-[slot=checkbox-group]:gap-3');
});

it('styles disabled and invalid fields from the bare data attributes', () => {
  render(
    <Field data-disabled data-invalid>
      <FieldLabel>Email</FieldLabel>
      <FieldContent>
        <FieldTitle>Title</FieldTitle>
      </FieldContent>
    </Field>,
  );
  const disabledSelector =
    'group-[[data-disabled]:not([data-disabled=false])]/field:opacity-50';

  expect(screen.getByRole('group')).toHaveClass(
    'data-invalid:not-data-[invalid=false]:text-destructive-500',
  );
  expect(screen.getByText('Email')).toHaveClass(disabledSelector);
  expect(screen.getByText('Title')).toHaveClass(disabledSelector);
});
