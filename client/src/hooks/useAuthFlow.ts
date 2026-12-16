import { useState } from 'react';
import { AuthScreenName } from '../types/auth.types';

export const useAuthFlow = () => {
  const [screen, setScreen] = useState<AuthScreenName>('splash');

  const goToSignIn = (): void => {
    setScreen('signIn');
  };

  const goToSignUp = (): void => {
    setScreen('signUp');
  };

  const goToSplash = (): void => {
    setScreen('splash');
  };

  return {
    screen,
    goToSignIn,
    goToSignUp,
    goToSplash,
  };
};
