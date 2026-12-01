import { describe, expect, it } from 'vitest';
import { getTextDirection } from './text-direction.js';

describe('getTextDirection', () => {
  it('returns ltr for plain English text', () => {
    expect(getTextDirection('What is the capital of France?')).toBe('ltr');
  });

  it('returns rtl for plain Hebrew text', () => {
    expect(getTextDirection('מה זה בינה מלאכותית?')).toBe('rtl');
  });

  it('returns rtl for Arabic text', () => {
    expect(getTextDirection('مرحبا بالعالم')).toBe('rtl');
  });

  it('returns rtl when Hebrew follows an English technical term, not just the first character', () => {
    expect(getTextDirection('SCIKIT-LEARN ללמידת מכונה')).toBe('rtl');
  });

  it('returns ltr for an empty string', () => {
    expect(getTextDirection('')).toBe('ltr');
  });

  it('returns ltr for digits and punctuation only', () => {
    expect(getTextDirection('100% — 3.14')).toBe('ltr');
  });
});
