import { cn } from '@/lib/utils';
import { describe, expect, it } from 'vitest';

describe('cn', () => {
  it('keeps a theme font size next to a text color', () => {
    expect(cn('text-body', 'text-grayscale-opacity-900')).toBe(
      'text-body text-grayscale-opacity-900',
    );
  });

  it('lets a later font size replace an earlier one', () => {
    expect(cn('text-sm', 'text-caption-1')).toBe('text-caption-1');
    expect(cn('text-h1', 'text-xs')).toBe('text-xs');
  });
});
