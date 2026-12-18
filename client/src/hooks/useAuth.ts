import { useCallback, useEffect, useRef, useState } from 'react';
import * as authService from '../services/auth/authService';
import {
  AuthResult,
  RegistrationDetails,
  Session,
  SignInThrottleState,
} from '../types/auth.types';

const toResult = (error: unknown): AuthResult => {
  if (authService.isAuthFailure(error)) {
    return { ok: false, code: error.code, message: error.message };
  }
  return { ok: false, code: 'storeUnavailable' };
};

export const useAuth = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [throttle, setThrottle] = useState<SignInThrottleState>(authService.EMPTY_THROTTLE);
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState('');
  const processingRef = useRef(false);

  useEffect(() => {
    let active = true;
    const unsubscribe = authService.subscribeToAuthSession((nextSession, pendingEmail) => {
      if (!active) {
        return;
      }
      setSession(nextSession);
      setPendingVerificationEmail(pendingEmail);
      setIsRestoring(false);
    });

    void authService.readThrottle().then((value) => {
      if (active) {
        setThrottle(value ?? authService.EMPTY_THROTTLE);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const runExclusive = useCallback(async (action: () => Promise<AuthResult>): Promise<AuthResult> => {
    if (processingRef.current) {
      return { ok: false };
    }
    processingRef.current = true;
    setIsProcessing(true);
    try {
      return await action();
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  }, []);

  const signUpAccount = useCallback(
    (details: RegistrationDetails): Promise<AuthResult> =>
      runExclusive(async () => {
        try {
          await authService.signUp(details);
          setPendingVerificationEmail(details.email);
          return { ok: true };
        } catch (error) {
          return toResult(error);
        }
      }),
    [runExclusive],
  );

  const signInAccount = useCallback(
    (email: string, password: string): Promise<AuthResult> =>
      runExclusive(async () => {
        try {
          const currentThrottle = (await authService.readThrottle()) ?? authService.EMPTY_THROTTLE;
          setThrottle(currentThrottle);
          if (currentThrottle.pauseUntil !== null && Date.now() < currentThrottle.pauseUntil) {
            return { ok: false, code: 'tooManyAttempts' };
          }

          const nextSession = await authService.signIn(email, password);
          setSession(nextSession);
          setPendingVerificationEmail('');
          setThrottle(authService.EMPTY_THROTTLE);
          return { ok: true };
        } catch (error) {
          const result = toResult(error);
          if (result.code === 'emailNotVerified') {
            setPendingVerificationEmail(email);
          }
          try {
            setThrottle(await authService.readThrottle());
          } catch {
            setThrottle(authService.EMPTY_THROTTLE);
          }
          return result;
        }
      }),
    [runExclusive],
  );

  const refreshVerification = useCallback(
    (): Promise<AuthResult> =>
      runExclusive(async () => {
        try {
          const nextSession = await authService.reloadSession();
          if (nextSession) {
            setSession(nextSession);
            setPendingVerificationEmail('');
            return { ok: true };
          }
          return { ok: false, code: 'emailNotVerified' };
        } catch (error) {
          return toResult(error);
        }
      }),
    [runExclusive],
  );

  const resendVerification = useCallback(
    (): Promise<AuthResult> =>
      runExclusive(async () => {
        try {
          await authService.resendVerificationEmail();
          return { ok: true };
        } catch (error) {
          return toResult(error);
        }
      }),
    [runExclusive],
  );

  const signOutAccount = useCallback(async (): Promise<void> => {
    if (processingRef.current) {
      return;
    }
    processingRef.current = true;
    setIsProcessing(true);
    try {
      await authService.signOut();
      setSession(null);
      setPendingVerificationEmail('');
      setThrottle(authService.EMPTY_THROTTLE);
    } catch {
      setSession(null);
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  }, []);

  return {
    session,
    isRestoring,
    isProcessing,
    throttle,
    pendingVerificationEmail,
    signUpAccount,
    signInAccount,
    refreshVerification,
    resendVerification,
    signOutAccount,
  };
};
