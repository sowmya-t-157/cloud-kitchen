export const validateRequired = (value: string): boolean => value.trim().length > 0;

export const validateEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const validatePhone = (value: string): boolean => {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^[+()\-\s\d]+$/.test(trimmed);
};

export const validatePasswordMatch = (password: string, confirmPassword: string): boolean =>
  password === confirmPassword;
