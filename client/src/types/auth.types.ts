export type AuthScreenName = 'splash' | 'signIn' | 'signUp' | 'verifyEmail' | 'authenticated';

export type RegistrationDetails = {
  name: string;
  phone: string;
  email: string;
  password: string;
};

export type AuthErrorCode =
  | 'emailInvalid'
  | 'emailDuplicate'
  | 'phoneDuplicate'
  | 'credentialsInvalid'
  | 'emailNotVerified'
  | 'tooManyAttempts'
  | 'storeUnavailable'
  | 'verificationRequired'
  | 'networkUnavailable';

export type AuthResult = {
  ok: boolean;
  code?: AuthErrorCode;
  message?: string;
};

export type Session = {
  uid: string;
  email: string;
  emailVerified: boolean;
};

export type SignInThrottleState = {
  failedCount: number;
  pauseUntil: number | null;
};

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
