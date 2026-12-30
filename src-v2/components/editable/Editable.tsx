'use client';

import { Input } from '@/components/input/input/Input';
import { cn } from '@/lib/utils';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type {
  ComponentPropsWithoutRef,
  ComponentRef,
  KeyboardEvent,
  ReactNode,
  Ref,
} from 'react';

const textSelectionInputTypes = new Set([
  'email',
  'password',
  'search',
  'tel',
  'text',
  'url',
]);

function moveCaretToEnd(
  node: HTMLInputElement | HTMLTextAreaElement,
) {
  if (
    node instanceof HTMLInputElement &&
    !textSelectionInputTypes.has(node.type)
  ) {
    return;
  }

  const end = node.value.length;
  node.setSelectionRange(end, end);
}

// Enter and Escape belong to the IME while it is composing. Safari reports
// the key that ends composition with isComposing false but keyCode 229.
function isImeKeyEvent(event: KeyboardEvent<HTMLElement>) {
  return event.nativeEvent.isComposing || event.keyCode === 229;
}

type EditableContextValue = {
  value: string;
  stagedValue: string;
  setStagedValue: (next: string) => void;
  isEditing: boolean;
  enterEdit: () => void;
  commitAndExit: () => void;
  cancelAndExit: () => void;
  disabled: boolean;
  readOnly: boolean;
  placeholder?: string;
};

const EditableContext = createContext<EditableContextValue | null>(
  null,
);

function useEditableContext() {
  const ctx = useContext(EditableContext);
  if (!ctx) {
    throw new Error(
      'Editable subcomponents must be rendered inside <Editable>',
    );
  }
  return ctx;
}

export type EditableProps = Omit<
  ComponentPropsWithoutRef<'div'>,
  'onChange' | 'defaultValue'
> & {
  value?: string;
  defaultValue?: string;
  onCommit?: (value: string) => void;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  children: ReactNode;
};

const Editable = function Editable({
  value: controlledValue,
  defaultValue,
  onCommit,
  disabled = false,
  readOnly = false,
  placeholder,
  className,
  children,
  ref,
  ...divProps
}: Omit<EditableProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? '',
  );
  const value = isControlled
    ? (controlledValue ?? '')
    : internalValue;

  const [isEditing, setIsEditing] = useState(false);
  // null until the user types, so an untouched field follows `value` and
  // leaving it commits nothing.
  const [draft, setStagedValue] = useState<string | null>(null);
  const stagedValue = draft ?? value;

  const enterEdit = useCallback(() => {
    if (disabled || readOnly) return;
    setStagedValue(null);
    setIsEditing(true);
  }, [disabled, readOnly]);

  const commitAndExit = useCallback(() => {
    setIsEditing(false);
    if (stagedValue !== value) {
      if (!isControlled) setInternalValue(stagedValue);
      onCommit?.(stagedValue);
    }
  }, [stagedValue, value, isControlled, onCommit]);

  const cancelAndExit = useCallback(() => {
    setStagedValue(null);
    setIsEditing(false);
  }, []);

  const ctx = useMemo<EditableContextValue>(
    () => ({
      value,
      stagedValue,
      setStagedValue,
      isEditing,
      enterEdit,
      commitAndExit,
      cancelAndExit,
      disabled,
      readOnly,
      placeholder,
    }),
    [
      value,
      stagedValue,
      isEditing,
      enterEdit,
      commitAndExit,
      cancelAndExit,
      disabled,
      readOnly,
      placeholder,
    ],
  );

  return (
    <EditableContext.Provider value={ctx}>
      <div
        ref={ref}
        data-slot="editable"
        className={cn('relative inline-flex w-full', className)}
        {...divProps}
        data-editing={isEditing || undefined}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
      >
        {children}
      </div>
    </EditableContext.Provider>
  );
};

export type EditableDisplayProps = ComponentPropsWithoutRef<'button'>;

const EditableDisplay = function EditableDisplay({
  className,
  children,
  onClick,
  ref,
  ...props
}: Omit<EditableDisplayProps, 'ref'> & {
  ref?: Ref<HTMLButtonElement>;
}) {
  const {
    value,
    isEditing,
    enterEdit,
    disabled,
    readOnly,
    placeholder,
  } = useEditableContext();

  if (isEditing) return null;

  const isEmpty = value.length === 0;

  return (
    <button
      ref={ref}
      type="button"
      data-slot="editable-display"
      disabled={disabled || readOnly}
      onClick={(event) => {
        enterEdit();
        onClick?.(event);
      }}
      className={cn(
        'box-border inline-flex h-8 w-full min-w-0 items-center rounded border border-transparent bg-transparent px-2 py-1.5 text-left font-sans text-sm leading-5 text-grayscale-opacity-800 outline-none transition-[border-color,background-color,color] duration-200',
        'hover:border-grayscale-opacity-300 focus-visible:border-primary-500',
        'data-[empty]:border-grayscale-opacity-300 data-[empty]:text-grayscale-opacity-400',
        'disabled:cursor-not-allowed disabled:hover:border-transparent',
        className,
      )}
      {...props}
      data-empty={isEmpty || undefined}
    >
      {children ?? (
        <span className="min-w-0 truncate">
          {isEmpty ? placeholder : value}
        </span>
      )}
    </button>
  );
};

export type EditableInputProps = Omit<
  ComponentPropsWithoutRef<typeof Input>,
  'value' | 'defaultValue' | 'onChange' | 'appearance'
>;

type InputElement = ComponentRef<typeof Input>;

const EditableInput = function EditableInput({
  className,
  onBlur,
  onKeyDown,
  ref,
  ...props
}: Omit<EditableInputProps, 'ref'> & { ref?: Ref<InputElement> }) {
  const {
    stagedValue,
    setStagedValue,
    isEditing,
    commitAndExit,
    cancelAndExit,
  } = useEditableContext();
  const innerRef = useRef<InputElement | null>(null);

  useEffect(() => {
    if (!isEditing) return;
    const node = innerRef.current;
    if (!node) return;
    node.focus();
    if (node instanceof HTMLInputElement) moveCaretToEnd(node);
  }, [isEditing]);

  if (!isEditing) return null;

  return (
    <Input
      ref={(node) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="editable-input"
      appearance="ghost"
      value={stagedValue}
      onChange={(event) => setStagedValue(event.target.value)}
      onBlur={(event) => {
        commitAndExit();
        onBlur?.(event);
      }}
      onKeyDown={(event) => {
        if (isImeKeyEvent(event)) {
          // Leave the key to the IME.
        } else if (event.key === 'Escape') {
          event.preventDefault();
          cancelAndExit();
        } else if (event.key === 'Enter') {
          event.preventDefault();
          commitAndExit();
        }
        onKeyDown?.(event);
      }}
      className={cn(
        'border-grayscale-opacity-300 transition-[border-color,background-color,color] duration-200',
        className,
      )}
      {...props}
    />
  );
};

export type EditableTextareaProps = Omit<
  ComponentPropsWithoutRef<'textarea'>,
  'value' | 'defaultValue' | 'onChange'
>;

const EditableTextarea = function EditableTextarea({
  className,
  onBlur,
  onKeyDown,
  ref,
  ...props
}: Omit<EditableTextareaProps, 'ref'> & {
  ref?: Ref<HTMLTextAreaElement>;
}) {
  const {
    stagedValue,
    setStagedValue,
    isEditing,
    commitAndExit,
    cancelAndExit,
  } = useEditableContext();
  const innerRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!isEditing) return;
    const node = innerRef.current;
    if (!node) return;
    node.focus();
    moveCaretToEnd(node);
  }, [isEditing]);

  if (!isEditing) return null;

  return (
    <textarea
      ref={(node) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="editable-textarea"
      value={stagedValue}
      onChange={(event) => setStagedValue(event.target.value)}
      onBlur={(event) => {
        commitAndExit();
        onBlur?.(event);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !isImeKeyEvent(event)) {
          event.preventDefault();
          cancelAndExit();
        }
        onKeyDown?.(event);
      }}
      className={cn(
        'box-border w-full min-w-0 rounded border border-transparent bg-transparent px-2 py-1.5 font-sans text-sm leading-5 font-normal text-grayscale-opacity-800 outline-none transition-colors duration-200',
        'placeholder:text-grayscale-opacity-400 hover:border-grayscale-opacity-500 focus-visible:border-primary-500',
        'aria-invalid:border-destructive-500',
        className,
      )}
      {...props}
    />
  );
};

export { Editable, EditableDisplay, EditableInput, EditableTextarea };
