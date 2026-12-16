import {
  validateEmail,
  validatePasswordMatch,
  validatePhone,
  validateRequired,
} from './validation';

describe('validation', () => {
  it('validates required values', () => {
    expect(validateRequired('hello')).toBe(true);
    expect(validateRequired('   ')).toBe(false);
  });

  it('validates email format', () => {
    expect(validateEmail('user@example.com')).toBe(true);
    expect(validateEmail('bad-email')).toBe(false);
  });

  it('validates phone format', () => {
    expect(validatePhone('+1 555 555 5555')).toBe(true);
    expect(validatePhone('12345')).toBe(false);
  });

  it('validates password match', () => {
    expect(validatePasswordMatch('secret123', 'secret123')).toBe(true);
    expect(validatePasswordMatch('secret123', 'different')).toBe(false);
  });
});
