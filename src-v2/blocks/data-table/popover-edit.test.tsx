import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  DateEditor,
  PeopleEditor,
  PopoverEditCell,
  TagsEditor,
} from './components/popover-edit';

describe('PopoverEditCell', () => {
  it('opens its editor and lets the editor close the popover', async () => {
    const user = userEvent.setup();
    render(
      <PopoverEditCell
        label="Edit status"
        editor={(close) => <button onClick={close}>Save</button>}
      >
        Draft
      </PopoverEditCell>,
    );

    await user.click(
      screen.getByRole('button', { name: 'Edit status' }),
    );
    expect(
      screen.getByRole('button', { name: 'Save' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() =>
      expect(
        screen.queryByRole('button', { name: 'Save' }),
      ).not.toBeInTheDocument(),
    );
  });
});

describe('multi-value editors', () => {
  it('adds and removes people while exposing selection state', async () => {
    const user = userEvent.setup();
    const onCommit = vi.fn();
    render(
      <PeopleEditor
        value={['a']}
        options={[
          { id: 'a', name: 'Alex', color: 'blue' },
          { id: 'b', name: 'Blair', color: 'green' },
        ]}
        onCommit={onCommit}
      />,
    );

    expect(
      screen.getByRole('option', { name: /Alex/ }),
    ).toHaveAttribute('aria-selected', 'true');
    await user.click(screen.getByRole('option', { name: /Alex/ }));
    expect(onCommit).toHaveBeenLastCalledWith([]);
    await user.click(screen.getByRole('option', { name: /Blair/ }));
    expect(onCommit).toHaveBeenLastCalledWith(['a', 'b']);
  });

  it('adds and removes tags', async () => {
    const user = userEvent.setup();
    const onCommit = vi.fn();
    render(
      <TagsEditor
        value={['one']}
        options={[
          { id: 'one', label: 'One' },
          { id: 'two', label: 'Two' },
        ]}
        onCommit={onCommit}
      />,
    );

    await user.click(screen.getByRole('option', { name: 'One' }));
    expect(onCommit).toHaveBeenLastCalledWith([]);
    await user.click(screen.getByRole('option', { name: 'Two' }));
    expect(onCommit).toHaveBeenLastCalledWith(['one', 'two']);
  });
});

describe('DateEditor', () => {
  it('formats a selected date and clears the selected day', async () => {
    const user = userEvent.setup();
    const onCommit = vi.fn();
    render(<DateEditor value="2026/03/18" onCommit={onCommit} />);

    await user.click(
      screen.getByRole('button', { name: /March 20th/ }),
    );
    expect(onCommit).toHaveBeenLastCalledWith('2026/03/20');

    await user.click(
      screen.getByRole('button', { name: /March 18th/ }),
    );
    expect(onCommit).toHaveBeenLastCalledWith('');
  });

  it('renders without a selected date', () => {
    render(<DateEditor value="" onCommit={vi.fn()} />);
    expect(screen.getByRole('grid')).toBeInTheDocument();
  });
});
