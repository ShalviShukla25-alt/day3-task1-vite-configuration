import { describe, expect, it } from 'vitest';
import { validateName } from './validation.js';

describe('validateName', () => {
  it('rejects empty input', () => {
    expect(validateName('   ').valid).toBe(false);
    expect(validateName('   ').message).toBe('Name is required.');
  });

  it('rejects a one-character name', () => {
    expect(validateName('A').message).toContain('at least 2');
  });

  it('trims and normalizes valid names', () => {
    expect(validateName('  Muskan   Singh  ')).toMatchObject({
      valid: true,
      value: 'Muskan Singh'
    });
  });

  it('rejects unsupported characters', () => {
    expect(validateName('Muskan123').valid).toBe(false);
  });

  it('rejects names longer than 40 characters', () => {
    expect(validateName('A'.repeat(41)).valid).toBe(false);
  });

  it('rejects non-string values safely', () => {
    expect(validateName(null).valid).toBe(false);
  });
});