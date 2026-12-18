import { getFunctions, httpsCallable } from 'firebase/functions';
import { getFirebaseApp } from './app';

export type BeginRegistrationRequest = {
  name: string;
  phone: string;
  email: string;
};

export type BeginRegistrationResponse = {
  requestId: string;
};

export const beginRegistration = async (
  payload: BeginRegistrationRequest,
): Promise<BeginRegistrationResponse> => {
  const functions = getFunctions(getFirebaseApp());
  const callable = httpsCallable<BeginRegistrationRequest, BeginRegistrationResponse>(
    functions,
    'beginRegistration',
  );
  const result = await callable(payload);
  return result.data;
};
