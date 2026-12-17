import { useEffect, useState } from 'react';
import { AuthScreenName } from '../types/auth.types';

type UseAuthFlowArgs = {
  isRestoring: boolean;
  isAuthenticated: boolean;
  isAwaitingVerification: boolean;
};

export const useAuthFlow = ({ isRestoring, isAuthenticated, isAwaitingVerification }: UseAuthFlowArgs) => {
  const [screen, setScreen] = useState<AuthScreenName>('splash');

  useEffect(() => {
    if (isRestoring) {
      setScreen('splash');
      return;
    }
    if (isAuthenticated) {
      setScreen('authenticated');
      return;
    }
    if (isAwaitingVerification) {
      setScreen('verifyEmail');
      return;
    }
    setScreen('signIn');
  }, [isRestoring, isAuthenticated, isAwaitingVerification]);

  const goToSignIn = (): void => {
    setScreen('signIn');
  };

  const goToSignUp = (): void => {
    setScreen('signUp');
  };

  const goToSplash = (): void => {
    setScreen('splash');
  };

  const goToAuthenticated = (): void => {
    setScreen('authenticated');
  };

  const goToVerifyEmail = (): void => {
    setScreen('verifyEmail');
  };

  return {
    screen,
    goToSignIn,
    goToSignUp,
    goToSplash,
    goToAuthenticated,
    goToVerifyEmail,
  };
};
