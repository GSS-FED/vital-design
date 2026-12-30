import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  Editable,
  EditableDisplay,
  EditableInput,
  EditableTextarea,
} from './Editable';

function setup(
  props?: Partial<React.ComponentProps<typeof Editable>>,
) {
  const onCommit = vi.fn();
  render(
    <Editable defaultValue="hello" onCommit={onCommit} {...props}>
      <EditableDisplay />
      <EditableInput />
    </Editable>,
  );
  return { onCommit };
}

describe('Editable', () => {
  it('renders the display in idle state', () => {
    setup();
    expect(screen.getByText('hello')).toBeInTheDocument();
    expect(
      screen.queryByDisplayValue('hello'),
    ).not.toBeInTheDocument();
  });

  it('truncates the default display text', () => {
    setup({
      defaultValue: 'very long editable value',
    });
    expect(screen.getByText('very long editable value')).toHaveClass(
      'truncate',
    );
  });

  it('enters edit mode on click and focuses the input', async () => {
    setup();
    const user = userEvent.setup();
    await user.click(screen.getByText('hello'));
    const input = screen.getByDisplayValue('hello');
    expect(input).toHaveFocus();
  });

  it('places the caret at the end when editing starts', async () => {
    setup();
    const user = userEvent.setup();
    await user.click(screen.getByText('hello'));
    const input = screen.getByDisplayValue('hello');
    expect(input).toHaveProperty('selectionStart', 5);
    expect(input).toHaveProperty('selectionEnd', 5);
  });

  it('commits on blur with the new value', async () => {
    const { onCommit } = setup();
    const user = userEvent.setup();
    await user.click(screen.getByText('hello'));
    const input = screen.getByDisplayValue('hello');
    await user.clear(input);
    await user.type(input, 'world');
    fireEvent.blur(input);
    expect(onCommit).toHaveBeenCalledWith('world');
    expect(screen.getByText('world')).toBeInTheDocument();
  });

  it('cancels on Escape and restores the display', async () => {
    const { onCommit } = setup();
    const user = userEvent.setup();
    await user.click(screen.getByText('hello'));
    const input = screen.getByDisplayValue('hello');
    await user.clear(input);
    await user.type(input, 'nope{Escape}');
    expect(onCommit).not.toHaveBeenCalled();
    expect(screen.getByText('hello')).toBeInTheDocument();
  });

  it('commits on Enter', async () => {
    const { onCommit } = setup();
    const user = userEvent.setup();
    await user.click(screen.getByText('hello'));
    const input = screen.getByDisplayValue('hello');
    await user.clear(input);
    await user.type(input, 'enterval{Enter}');
    expect(onCommit).toHaveBeenCalledWith('enterval');
  });

  it('does not enter edit mode when disabled', async () => {
    setup({ disabled: true });
    const user = userEvent.setup();
    await user.click(screen.getByRole('button'));
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('does not enter edit mode when readOnly', async () => {
    setup({ readOnly: true });
    const user = userEvent.setup();
    await user.click(screen.getByRole('button'));
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('shows placeholder when value is empty', () => {
    setup({ defaultValue: '', placeholder: 'click to add' });
    expect(screen.getByText('click to add')).toBeInTheDocument();
  });

  it('does not fire onCommit when value is unchanged', async () => {
    const { onCommit } = setup();
    const user = userEvent.setup();
    await user.click(screen.getByText('hello'));
    fireEvent.blur(screen.getByDisplayValue('hello'));
    expect(onCommit).not.toHaveBeenCalled();
  });

  it('keeps a controlled display unchanged until its owner updates', async () => {
    const onCommit = vi.fn();
    const user = userEvent.setup();
    render(
      <Editable value="controlled" onCommit={onCommit}>
        <EditableDisplay />
        <EditableInput />
      </Editable>,
    );

    await user.click(screen.getByText('controlled'));
    const input = screen.getByDisplayValue('controlled');
    await user.clear(input);
    await user.type(input, 'next{Enter}');

    expect(onCommit).toHaveBeenCalledWith('next');
    expect(screen.getByText('controlled')).toBeInTheDocument();
  });

  it('updates when a controlled owner accepts the commit', async () => {
    function Controlled() {
      const [value, setValue] = useState('before');
      return (
        <Editable value={value} onCommit={setValue}>
          <EditableDisplay />
          <EditableInput />
        </Editable>
      );
    }
    const user = userEvent.setup();
    render(<Controlled />);

    await user.click(screen.getByText('before'));
    const input = screen.getByDisplayValue('before');
    await user.clear(input);
    await user.type(input, 'after{Enter}');

    expect(screen.getByText('after')).toBeInTheDocument();
  });

  it('edits textarea content, places the caret at the end, and commits on blur', async () => {
    const onCommit = vi.fn();
    const ref = createRef<HTMLTextAreaElement>();
    const user = userEvent.setup();
    render(
      <Editable defaultValue="long note" onCommit={onCommit}>
        <EditableDisplay />
        <EditableTextarea ref={ref} aria-label="Note" />
      </Editable>,
    );

    await user.click(screen.getByText('long note'));
    const textarea = screen.getByRole('textbox', { name: 'Note' });
    expect(ref.current).toBe(textarea);
    expect(textarea).toHaveFocus();
    expect(textarea).toHaveProperty('selectionStart', 9);

    await user.clear(textarea);
    await user.type(textarea, 'changed');
    fireEvent.blur(textarea);
    expect(onCommit).toHaveBeenCalledWith('changed');
    expect(screen.getByText('changed')).toBeInTheDocument();
  });

  it('cancels textarea edits on Escape and calls a supplied key handler', async () => {
    const onCommit = vi.fn();
    const onKeyDown = vi.fn();
    const user = userEvent.setup();
    render(
      <Editable defaultValue="note" onCommit={onCommit}>
        <EditableDisplay>Open note</EditableDisplay>
        <EditableTextarea onKeyDown={onKeyDown} aria-label="Note" />
      </Editable>,
    );

    await user.click(screen.getByText('Open note'));
    await user.type(
      screen.getByRole('textbox', { name: 'Note' }),
      'x{Escape}',
    );

    expect(onKeyDown).toHaveBeenCalled();
    expect(onCommit).not.toHaveBeenCalled();
    expect(screen.getByText('Open note')).toBeInTheDocument();
  });

  it('does not use text selection APIs for a number input', async () => {
    const selectionSpy = vi.spyOn(
      HTMLInputElement.prototype,
      'setSelectionRange',
    );
    const user = userEvent.setup();
    render(
      <Editable defaultValue="12">
        <EditableDisplay />
        <EditableInput type="number" />
      </Editable>,
    );

    await user.click(screen.getByText('12'));
    expect(screen.getByRole('spinbutton')).toHaveFocus();
    expect(selectionSpy).not.toHaveBeenCalled();
  });

  it('forwards callback refs and custom display children', async () => {
    const inputRef = vi.fn();
    const user = userEvent.setup();
    render(
      <Editable defaultValue="value">
        <EditableDisplay>Custom display</EditableDisplay>
        <EditableInput ref={inputRef} />
      </Editable>,
    );

    await user.click(screen.getByText('Custom display'));
    expect(inputRef).toHaveBeenCalledWith(
      screen.getByDisplayValue('value'),
    );
  });

  it('rejects subcomponents outside the root', () => {
    expect(() => render(<EditableDisplay />)).toThrow(
      'Editable subcomponents must be rendered inside <Editable>',
    );
  });
});

function Synced({
  value,
  onCommit,
}: {
  value: string;
  onCommit: (value: string) => void;
}) {
  return (
    <Editable value={value} onCommit={onCommit}>
      <EditableDisplay />
      <EditableInput aria-label="name" />
    </Editable>
  );
}

describe('Editable value changes while editing', () => {
  it('shows the new value and does not commit an untouched draft', () => {
    const onCommit = vi.fn();
    const { rerender } = render(
      <Synced value="old" onCommit={onCommit} />,
    );
    fireEvent.click(screen.getByText('old'));
    rerender(<Synced value="new" onCommit={onCommit} />);
    const input = screen.getByRole('textbox', { name: 'name' });
    expect(input).toHaveValue('new');
    fireEvent.blur(input);
    expect(onCommit).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).toHaveTextContent('new');
  });

  it('keeps what the user typed', () => {
    const onCommit = vi.fn();
    const { rerender } = render(
      <Synced value="old" onCommit={onCommit} />,
    );
    fireEvent.click(screen.getByText('old'));
    const input = screen.getByRole('textbox', { name: 'name' });
    fireEvent.change(input, { target: { value: 'typed' } });
    rerender(<Synced value="new" onCommit={onCommit} />);
    expect(input).toHaveValue('typed');
    fireEvent.blur(input);
    expect(onCommit).toHaveBeenCalledWith('typed');
  });
});

describe.each([
  ['EditableInput', EditableInput],
  ['EditableTextarea', EditableTextarea],
])('%s during IME composition', (_, Field) => {
  it.each([
    ['Enter', { isComposing: true }],
    ['Enter', { keyCode: 229 }],
    ['Escape', { isComposing: true }],
    ['Escape', { keyCode: 229 }],
  ])('leaves %s to the IME (%o)', (key, composing) => {
    const onCommit = vi.fn();
    const onKeyDown = vi.fn();
    render(
      <Editable defaultValue="old" onCommit={onCommit}>
        <EditableDisplay />
        <Field aria-label="name" onKeyDown={onKeyDown} />
      </Editable>,
    );
    fireEvent.click(screen.getByText('old'));
    const field = screen.getByRole('textbox', { name: 'name' });
    fireEvent.change(field, { target: { value: 'typed' } });
    const notPrevented = fireEvent.keyDown(field, {
      key,
      ...composing,
    });
    expect(notPrevented).toBe(true);
    expect(field).toBeInTheDocument();
    expect(field).toHaveValue('typed');
    expect(onCommit).not.toHaveBeenCalled();
    expect(onKeyDown).toHaveBeenCalledOnce();
  });
});

describe('Editable caller handlers', () => {
  it('runs onClick and still enters edit mode', () => {
    const onClick = vi.fn();
    render(
      <Editable defaultValue="old">
        <EditableDisplay onClick={onClick} />
        <EditableInput aria-label="name" />
      </Editable>,
    );
    fireEvent.click(screen.getByText('old'));
    expect(onClick).toHaveBeenCalledOnce();
    expect(
      screen.getByRole('textbox', { name: 'name' }),
    ).toHaveFocus();
  });

  it.each([
    ['EditableInput', EditableInput],
    ['EditableTextarea', EditableTextarea],
  ])('runs %s onBlur and still commits', (_, Field) => {
    const onBlur = vi.fn();
    const onCommit = vi.fn();
    render(
      <Editable defaultValue="old" onCommit={onCommit}>
        <EditableDisplay />
        <Field aria-label="name" onBlur={onBlur} />
      </Editable>,
    );
    fireEvent.click(screen.getByText('old'));
    const field = screen.getByRole('textbox', { name: 'name' });
    fireEvent.change(field, { target: { value: 'typed' } });
    fireEvent.blur(field);
    expect(onBlur).toHaveBeenCalledOnce();
    expect(onCommit).toHaveBeenCalledWith('typed');
    expect(screen.getByRole('button')).toHaveTextContent('typed');
  });

  it.each([
    ['EditableInput', EditableInput],
    ['EditableTextarea', EditableTextarea],
  ])('commits once, before %s onBlur runs', (_, Field) => {
    const calls: string[] = [];
    render(
      <Editable
        defaultValue="old"
        onCommit={(next) => calls.push(`commit:${next}`)}
      >
        <EditableDisplay />
        <Field aria-label="name" onBlur={() => calls.push('blur')} />
      </Editable>,
    );
    fireEvent.click(screen.getByText('old'));
    const field = screen.getByRole('textbox', { name: 'name' });
    fireEvent.change(field, { target: { value: 'typed' } });
    fireEvent.blur(field);
    expect(calls).toEqual(['commit:typed', 'blur']);
  });
});
