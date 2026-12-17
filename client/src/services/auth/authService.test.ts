jest.mock('../firebase/auth', () => ({ getFirebaseAuth: jest.fn() }));
jest.mock('../firebase/functions', () => ({ beginRegistration: jest.fn() }));
jest.mock('firebase/auth', () => ({
  createUserWithEmailAndPassword: jest.fn(),
  onAuthStateChanged: jest.fn(),
  reload: jest.fn(),
  sendEmailVerification: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
}));
jest.mock('firebase/app', () => ({ FirebaseError: class FirebaseError extends Error { code: string; constructor(code: string, message = code) { super(message); this.code = code; } } }));

import { createUserWithEmailAndPassword, onAuthStateChanged, reload, sendEmailVerification, signInWithEmailAndPassword, signOut as firebaseSignOut } from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { beginRegistration } from '../firebase/functions';
import { getFirebaseAuth } from '../firebase/auth';
import { readThrottle, resendVerificationEmail, signIn, signOut, signUp, subscribeToAuthSession } from './authService';

const auth = { currentUser: null as unknown };

beforeEach(() => {
  jest.clearAllMocks();
  (getFirebaseAuth as jest.Mock).mockReturnValue(auth);
  auth.currentUser = null;
});

describe('authService Firebase', () => {
  it('rejects non-gmail emails before calling Firebase', async () => {
    await expect(signUp({ name: 'Jane', phone: '+15555555555', email: 'jane@yahoo.com', password: 'secret123' })).rejects.toMatchObject({ code: 'emailInvalid' });
    expect(beginRegistration).not.toHaveBeenCalled();
  });

  it('registers with Gmail, creates Firebase user, and sends verification email', async () => {
    const user = { uid: 'u1', email: 'jane@gmail.com', emailVerified: false };
    (createUserWithEmailAndPassword as jest.Mock).mockResolvedValue({ user });
    (beginRegistration as jest.Mock).mockResolvedValue({ requestId: 'r1' });

    await signUp({ name: 'Jane Doe', phone: '+1 555 555 5555', email: 'Jane@Gmail.com', password: 'secret123' });

    expect(beginRegistration).toHaveBeenCalledWith({ name: 'Jane Doe', phone: '+1 555 555 5555', email: 'jane@gmail.com' });
    expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(auth, 'jane@gmail.com', 'secret123');
    expect(sendEmailVerification).toHaveBeenCalledWith(user);
  });

  it('blocks sign-in when email is not verified and sends verification', async () => {
    const user = { uid: 'u1', email: 'jane@gmail.com', emailVerified: false };
    (signInWithEmailAndPassword as jest.Mock).mockResolvedValue({ user });

    await expect(signIn('jane@gmail.com', 'secret123')).rejects.toMatchObject({ code: 'emailNotVerified' });
    expect(sendEmailVerification).toHaveBeenCalledWith(user);
  });

  it('returns a session for a verified sign-in', async () => {
    const user = { uid: 'u1', email: 'jane@gmail.com', emailVerified: true };
    (signInWithEmailAndPassword as jest.Mock).mockResolvedValue({ user });

    await expect(signIn('jane@gmail.com', 'secret123')).resolves.toEqual({ uid: 'u1', email: 'jane@gmail.com', emailVerified: true });
  });

  it('maps wrong password to credentialsInvalid and throttles after 5 failures', async () => {
    (signInWithEmailAndPassword as jest.Mock).mockRejectedValue(new FirebaseError('auth/invalid-credential'));

    for (let i = 0; i < 4; i += 1) {
      await expect(signIn('jane@gmail.com', 'wrongpass')).rejects.toMatchObject({ code: 'credentialsInvalid' });
    }
    await expect(signIn('jane@gmail.com', 'wrongpass')).rejects.toMatchObject({ code: 'credentialsInvalid' });
    expect((await readThrottle()).pauseUntil).not.toBeNull();
    await expect(signIn('jane@gmail.com', 'secret123')).rejects.toMatchObject({ code: 'tooManyAttempts' });
  });

  it('subscribes to auth state and reports pending verification', () => {
    (onAuthStateChanged as jest.Mock).mockImplementation((_authValue, cb) => {
      cb({ uid: 'u1', email: 'jane@gmail.com', emailVerified: false });
      return jest.fn();
    });
    const onChange = jest.fn();

    const unsubscribe = subscribeToAuthSession(onChange);

    expect(onChange).toHaveBeenCalledWith(null, 'jane@gmail.com');
    expect(typeof unsubscribe).toBe('function');
  });

  it('resends email for current user and reloads verification state', async () => {
    const user = { uid: 'u1', email: 'jane@gmail.com', emailVerified: false };
    auth.currentUser = user;
    (reload as jest.Mock).mockImplementation(async () => {
      user.emailVerified = true;
    });

    await expect(resendVerificationEmail()).resolves.toBeUndefined();
    expect(sendEmailVerification).toHaveBeenCalledWith(user);
  });

  it('signs out', async () => {
    await signOut();
    expect(firebaseSignOut).toHaveBeenCalledWith(auth);
  });
});
