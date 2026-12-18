import { act, renderHook } from '@testing-library/react';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { useDebounceValue } from './useDebounceValue';

describe('useDebounceValue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebounceValue('initial'));

    expect(result.current).toBe('initial');
  });

  it('updates only after the default delay', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounceValue(value),
      { initialProps: { value: 'first' } },
    );

    rerender({ value: 'second' });
    act(() => {
      vi.advanceTimersByTime(499);
    });
    expect(result.current).toBe('first');

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current).toBe('second');
  });

  it('resets the timer after rapid changes', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounceValue(value),
      { initialProps: { value: 'first' } },
    );

    rerender({ value: 'second' });
    act(() => {
      vi.advanceTimersByTime(300);
    });
    rerender({ value: 'third' });
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current).toBe('first');

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe('third');
  });

  it('uses a custom delay', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounceValue(value, delay),
      { initialProps: { value: 'first', delay: 75 } },
    );

    rerender({ value: 'second', delay: 75 });
    act(() => {
      vi.advanceTimersByTime(74);
    });
    expect(result.current).toBe('first');
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current).toBe('second');
  });

  it('clears the pending update on unmount', () => {
    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');
    const { rerender, unmount } = renderHook(
      ({ value }) => useDebounceValue(value, 100),
      { initialProps: { value: 'first' } },
    );

    rerender({ value: 'second' });
    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });
});
