export const validateRequired = (value: string): boolean => value.trim().length > 0;

export const validateEmail = (value: string): boolean =>
  /^[^\s@]+@gmail\.com$/i.test(value.trim());

export const validatePhone = (value: string): boolean => {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^[+()\-\s\d]+$/.test(trimmed);
};

export const validatePasswordMatch = (password: string, confirmPassword: string): boolean =>
  password === confirmPassword;

export const normalizeEmail = (value: string): string => value.trim().toLowerCase();

export const normalizePhone = (value: string): string => value.trim().replace(/[\s()\-]/g, '');

export const validateName = (value: string): boolean => {
  const name = value.trim();
  return (
    name.length >= 2 &&
    name.length <= 80 &&
    /^[A-Za-zÀ-ÖØ-öø-ÿ .'-]+$/.test(name) &&
    /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(name)
  );
};

export const validatePasswordLength = (value: string): boolean => value.length >= 8;
