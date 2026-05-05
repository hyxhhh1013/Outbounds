import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn', () => {
  it('should merge class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('should handle conditional classes with false', () => {
    expect(cn('a', false && 'b', 'c')).toBe('a c');
  });

  it('should handle conditional classes with true', () => {
    expect(cn('a', true && 'b', 'c')).toBe('a b c');
  });

  it('should merge Tailwind classes correctly (last wins)', () => {
    expect(cn('px-4', 'px-2')).toBe('px-2');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
  });

  it('should handle undefined and null', () => {
    expect(cn('a', undefined, 'b', null)).toBe('a b');
  });

  it('should handle empty string', () => {
    expect(cn('')).toBe('');
  });

  it('should handle no arguments', () => {
    expect(cn()).toBe('');
  });

  it('should handle object syntax', () => {
    expect(cn({ foo: true, bar: false })).toBe('foo');
  });

  it('should handle array syntax', () => {
    expect(cn(['a', 'b'])).toBe('a b');
  });

  it('should handle mixed arguments', () => {
    expect(cn('a', ['b', 'c'], { d: true, e: false })).toBe('a b c d');
  });
});
