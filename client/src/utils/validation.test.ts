import {
  normalizeEmail,
  normalizePhone,
  validateEmail,
  validateName,
  validatePasswordLength,
  validatePasswordMatch,
  validatePhone,
  validateRequired,
} from './validation';

describe('validation', () => {
  it('validates required values', () => {
    expect(validateRequired('hello')).toBe(true);
    expect(validateRequired('   ')).toBe(false);
  });

  it('validates gmail-only email format', () => {
    expect(validateEmail('user@gmail.com')).toBe(true);
    expect(validateEmail('USER@GMAIL.COM')).toBe(true);
    expect(validateEmail(' user@gmail.com ')).toBe(true);
    expect(validateEmail('user@yahoo.com')).toBe(false);
    expect(validateEmail('user@googlemail.com')).toBe(false);
    expect(validateEmail('user@gmail.com.evil.com')).toBe(false);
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

  it('normalizes email and phone for uniqueness and sign-in', () => {
    expect(normalizeEmail('  Jane@Gmail.COM ')).toBe('jane@gmail.com');
    expect(normalizePhone(' (+1) 555-555-5555 ')).toBe('+15555555555');
  });

  it('validates names with accents and separators', () => {
    expect(validateName("Jean-Luc O'Neill")).toBe(true);
    expect(validateName('Zoë')).toBe(true);
    expect(validateName('12345')).toBe(false);
  });

  it('enforces the minimum password length', () => {
    expect(validatePasswordLength('secret123')).toBe(true);
    expect(validatePasswordLength('short')).toBe(false);
  });

  it('rejects blank, symbol-only and over-length names', () => {
    expect(validateName('   ')).toBe(false);
    expect(validateName('---')).toBe(false);
    expect(validateName('a'.repeat(81))).toBe(false);
    expect(validateName('a'.repeat(80))).toBe(true);
  });

  it('rejects malformed emails with whitespace or no suffix', () => {
    expect(validateEmail('jane doe@gmail.com')).toBe(false);
    expect(validateEmail('jane@gmail')).toBe(false);
    expect(validateEmail('jane@example.com')).toBe(false);
  });

  it('rejects phone numbers with letters or invalid lengths', () => {
    expect(validatePhone('555-call-me')).toBe(false);
    expect(validatePhone('123')).toBe(false);
    expect(validatePhone('1'.repeat(16))).toBe(false);
  });

  it('requires an exact password confirmation', () => {
    expect(validatePasswordMatch('secret123', 'Secret123')).toBe(false);
    expect(validatePasswordMatch('secret123', 'secret123')).toBe(true);
  });
});
