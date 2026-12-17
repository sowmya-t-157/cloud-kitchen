import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  User,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { AuthErrorCode, RegistrationDetails, Session, SignInThrottleState } from '../../types/auth.types';
import { normalizeEmail, validateEmail } from '../../utils/validation';
import { getFirebaseAuth } from '../firebase/auth';
import { beginRegistration } from '../firebase/functions';

export const EMPTY_THROTTLE: SignInThrottleState = { failedCount: 0, pauseUntil: null };

const FAILURE_LIMIT = 5;
const PAUSE_MS = 30000;
let localThrottle: SignInThrottleState = EMPTY_THROTTLE;

export type AuthFailure = Error & { code: AuthErrorCode };

export const authFailure = (code: AuthErrorCode, message?: string): AuthFailure =>
  Object.assign(new Error(code), { code, message });

export const isAuthFailure = (error: unknown): error is AuthFailure =>
  error instanceof Error && 'code' in error && typeof (error as { code?: unknown }).code === 'string';

const toSession = (user: User): Session => ({
  uid: user.uid,
  email: user.email ?? '',
  emailVerified: user.emailVerified,
});

const mapFirebaseError = (error: unknown): AuthFailure => {
  if (error instanceof FirebaseError) {
    if (error.code === 'auth/email-already-in-use') {
      return authFailure('emailDuplicate');
    }
    if (
      error.code === 'auth/invalid-credential' ||
      error.code === 'auth/wrong-password' ||
      error.code === 'auth/user-not-found' ||
      error.code === 'auth/invalid-login-credentials'
    ) {
      return authFailure('credentialsInvalid');
    }
    if (error.code === 'auth/too-many-requests') {
      localThrottle = { failedCount: FAILURE_LIMIT, pauseUntil: Date.now() + PAUSE_MS };
      return authFailure('tooManyAttempts');
    }
    if (error.code === 'auth/network-request-failed' || error.code === 'unavailable') {
      return authFailure('networkUnavailable');
    }
    if (error.code === 'auth/invalid-email') {
      return authFailure('emailInvalid');
    }
    if (error.code === 'functions/already-exists' || error.code === 'already-exists') {
      return error.message.toLowerCase().includes('phone')
        ? authFailure('phoneDuplicate')
        : authFailure('emailDuplicate');
    }
    if (error.code === 'functions/invalid-argument' || error.code === 'invalid-argument') {
      const message = error.message.toLowerCase();
      if (message.includes('email')) {
        return authFailure('emailInvalid');
      }
      if (message.includes('phone')) {
        return authFailure('phoneDuplicate');
      }
      return authFailure('storeUnavailable');
    }
  }
  return isAuthFailure(error) ? error : authFailure('storeUnavailable');
};

export const signUp = async (details: RegistrationDetails): Promise<void> => {
  const email = normalizeEmail(details.email);
  if (!validateEmail(email)) {
    throw authFailure('emailInvalid');
  }

  try {
    await beginRegistration({
      name: details.name.trim(),
      phone: details.phone.trim(),
      email,
    });
    const auth = getFirebaseAuth();
    const credential = await createUserWithEmailAndPassword(auth, email, details.password);
    await sendEmailVerification(credential.user);
  } catch (error) {
    throw mapFirebaseError(error);
  }
};

export const signIn = async (emailInput: string, password: string): Promise<Session> => {
  const email = normalizeEmail(emailInput);
  if (!validateEmail(email)) {
    throw authFailure('emailInvalid');
  }

  const now = Date.now();
  if (localThrottle.pauseUntil !== null && now < localThrottle.pauseUntil) {
    throw authFailure('tooManyAttempts');
  }

  const auth = getFirebaseAuth();
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    if (!credential.user.emailVerified) {
      await sendEmailVerification(credential.user);
      throw authFailure('emailNotVerified');
    }
    localThrottle = EMPTY_THROTTLE;
    return toSession(credential.user);
  } catch (error) {
    const mapped = mapFirebaseError(error);
    if (mapped.code === 'credentialsInvalid') {
      const failedCount =
        localThrottle.pauseUntil !== null && now >= localThrottle.pauseUntil ? 1 : localThrottle.failedCount + 1;
      localThrottle =
        failedCount >= FAILURE_LIMIT ? { failedCount, pauseUntil: now + PAUSE_MS } : { failedCount, pauseUntil: null };
    }
    throw mapped;
  }
};

export const restoreSession = (): Promise<Session | null> => {
  const auth = getFirebaseAuth();
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user && user.emailVerified ? toSession(user) : null);
    });
  });
};

export const subscribeToAuthSession = (
  onChange: (session: Session | null, pendingEmail: string) => void,
): (() => void) => {
  const auth = getFirebaseAuth();
  return onAuthStateChanged(auth, (user) => {
    if (!user) {
      onChange(null, '');
      return;
    }
    if (user.emailVerified) {
      onChange(toSession(user), '');
      return;
    }
    onChange(null, user.email ?? '');
  });
};

export const reloadSession = async (): Promise<Session | null> => {
  const auth = getFirebaseAuth();
  const user = auth.currentUser;
  if (!user) {
    return null;
  }
  await reload(user);
  if (!user.emailVerified) {
    return null;
  }
  return toSession(user);
};

export const resendVerificationEmail = async (): Promise<void> => {
  const auth = getFirebaseAuth();
  const user = auth.currentUser;
  if (!user) {
    throw authFailure('credentialsInvalid');
  }
  await sendEmailVerification(user);
};

export const readThrottle = async (): Promise<SignInThrottleState> => localThrottle;

export const signOut = async (): Promise<void> => {
  await firebaseSignOut(getFirebaseAuth());
};
