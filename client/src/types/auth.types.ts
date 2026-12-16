export type AuthScreenName = 'splash' | 'signIn' | 'signUp';

export type SignInFormState = {
  email: string;
  password: string;
  showPassword: boolean;
};

export type SignInErrors = {
  email: string;
  password: string;
  form: string;
};

export type SignUpFormState = {
  name: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
  showPassword: boolean;
  showConfirmPassword: boolean;
};

export type SignUpErrors = {
  name: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
  form: string;
};
