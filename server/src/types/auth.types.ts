export type RegistrationRequest = {
  name: string;
  phone: string;
  email: string;
  normalizedEmail: string;
  normalizedPhone: string;
  createdAt: string;
  consumedAt: string | null;
};

export type UserProfile = {
  uid: string;
  name: string;
  phone: string;
  email: string;
  createdAt: string;
};
