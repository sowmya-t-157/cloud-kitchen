import { act, renderHook, waitFor } from '@testing-library/react-native';
import * as authService from '../services/auth/authService';
import { AuthResult, Session } from '../types/auth.types';
import { useAuth } from './useAuth';

jest.mock('../services/auth/authService', () => ({
  EMPTY_THROTTLE: { failedCount: 0, pauseUntil: null },
  subscribeToAuthSession: jest.fn(),
  readThrottle: jest.fn(),
  signUp: jest.fn(),
  signIn: jest.fn(),
  signOut: jest.fn(),
  reloadSession: jest.fn(),
  resendVerificationEmail: jest.fn(),
  isAuthFailure: jest.fn(
    (error: unknown): boolean => error instanceof Error && 'code' in error && typeof (error as { code?: unknown }).code === 'string',
  ),
}));

const session: Session = { uid: 'u1', email: 'jane@gmail.com', emailVerified: true };

beforeEach(() => {
  jest.clearAllMocks();
  (authService.subscribeToAuthSession as jest.Mock).mockImplementation((cb) => {
    cb(null, '');
    return jest.fn();
  });
  (authService.readThrottle as jest.Mock).mockResolvedValue(authService.EMPTY_THROTTLE);
  (authService.signUp as jest.Mock).mockResolvedValue(undefined);
  (authService.signIn as jest.Mock).mockResolvedValue(session);
  (authService.signOut as jest.Mock).mockResolvedValue(undefined);
  (authService.reloadSession as jest.Mock).mockResolvedValue(null);
  (authService.resendVerificationEmail as jest.Mock).mockResolvedValue(undefined);
});

describe('useAuth', () => {
  it('restores a verified session from subscription', async () => {
    (authService.subscribeToAuthSession as jest.Mock).mockImplementation((cb) => {
      cb(session, '');
      return jest.fn();
    });
    const { result } = renderHook(() => useAuth());

    await waitFor(() => expect(result.current.isRestoring).toBe(false));
    expect(result.current.session).toEqual(session);
  });

  it('clears the session on sign out', async () => {
    (authService.subscribeToAuthSession as jest.Mock).mockImplementation((cb) => {
      cb(session, '');
      return jest.fn();
    });
    const { result } = renderHook(() => useAuth());
    await waitFor(() => expect(result.current.session).toEqual(session));

    await act(async () => {
      await result.current.signOutAccount();
    });

    expect(authService.signOut).toHaveBeenCalledTimes(1);
    expect(result.current.session).toBeNull();
  });

  it('blocks sign-in while the persisted throttle pause is active', async () => {
    (authService.readThrottle as jest.Mock).mockResolvedValue({ failedCount: 5, pauseUntil: Date.now() + 30000 });
    const { result } = renderHook(() => useAuth());
    await waitFor(() => expect(result.current.isRestoring).toBe(false));

    let outcome: AuthResult | undefined;
    await act(async () => {
      outcome = await result.current.signInAccount('jane@gmail.com', 'secret123');
    });

    expect(outcome).toEqual({ ok: false, code: 'tooManyAttempts' });
    expect(authService.signIn).not.toHaveBeenCalled();
  });

  it('ignores a duplicate submit while a sign-in is processing', async () => {
    let release: (value: Session) => void = () => undefined;
    (authService.signIn as jest.Mock).mockImplementation(
      () => new Promise<Session>((resolve) => {
        release = resolve;
      }),
    );
    const { result } = renderHook(() => useAuth());
    await waitFor(() => expect(result.current.isRestoring).toBe(false));

    let firstCall: Promise<AuthResult> | undefined;
    let secondCall: Promise<AuthResult> | undefined;
    await act(async () => {
      firstCall = result.current.signInAccount('jane@gmail.com', 'secret123');
      secondCall = result.current.signInAccount('jane@gmail.com', 'secret123');
    });
    await waitFor(() => expect(authService.signIn).toHaveBeenCalledTimes(1));

    let first: AuthResult | undefined;
    let second: AuthResult | undefined;
    await act(async () => {
      release(session);
      [first, second] = await Promise.all([firstCall!, secondCall!]);
    });

    expect(authService.signIn).toHaveBeenCalledTimes(1);
    expect(first).toEqual({ ok: true });
    expect(second).toEqual({ ok: false });
  });

  it('reports sign-up success, duplicate errors and store failures', async () => {
    const { result } = renderHook(() => useAuth());
    await waitFor(() => expect(result.current.isRestoring).toBe(false));
    const details = {
      name: 'Jane Doe',
      phone: '+15555555555',
      email: 'jane@gmail.com',
      password: 'secret123',
    };

    let outcome: AuthResult | undefined;
    await act(async () => {
      outcome = await result.current.signUpAccount(details);
    });
    expect(outcome).toEqual({ ok: true });
    expect(result.current.pendingVerificationEmail).toBe('jane@gmail.com');

    (authService.signUp as jest.Mock).mockRejectedValueOnce(Object.assign(new Error('emailDuplicate'), { code: 'emailDuplicate' }));
    await act(async () => {
      outcome = await result.current.signUpAccount(details);
    });
    expect(outcome).toEqual({ ok: false, code: 'emailDuplicate', message: 'emailDuplicate' });

    (authService.signUp as jest.Mock).mockRejectedValueOnce(new Error('boom'));
    await act(async () => {
      outcome = await result.current.signUpAccount(details);
    });
    expect(outcome).toEqual({ ok: false, code: 'storeUnavailable' });
  });

  it('refreshes the persisted throttle after a failed sign-in', async () => {
    (authService.signIn as jest.Mock).mockRejectedValueOnce(Object.assign(new Error('credentialsInvalid'), { code: 'credentialsInvalid' }));
    (authService.readThrottle as jest.Mock)
      .mockResolvedValueOnce(authService.EMPTY_THROTTLE)
      .mockResolvedValueOnce(authService.EMPTY_THROTTLE)
      .mockResolvedValueOnce({ failedCount: 1, pauseUntil: null });
    const { result } = renderHook(() => useAuth());
    await waitFor(() => expect(result.current.isRestoring).toBe(false));

    let outcome: AuthResult | undefined;
    await act(async () => {
      outcome = await result.current.signInAccount('jane@gmail.com', 'wrongpass');
    });

    expect(outcome).toEqual({ ok: false, code: 'credentialsInvalid', message: 'credentialsInvalid' });
    expect(result.current.throttle).toEqual({ failedCount: 1, pauseUntil: null });
  });

  it('tracks verification refresh and resend', async () => {
    (authService.reloadSession as jest.Mock).mockResolvedValueOnce(session);
    const { result } = renderHook(() => useAuth());
    await waitFor(() => expect(result.current.isRestoring).toBe(false));

    let outcome: AuthResult | undefined;
    await act(async () => {
      outcome = await result.current.resendVerification();
    });
    expect(outcome).toEqual({ ok: true });

    await act(async () => {
      outcome = await result.current.refreshVerification();
    });
    expect(outcome).toEqual({ ok: true });
    expect(result.current.session).toEqual(session);
  });
});
