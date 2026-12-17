import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { useAuth } from './src/hooks/useAuth';
import { useAuthFlow } from './src/hooks/useAuthFlow';
import { AuthenticatedScreen } from './src/screens/Authenticated';
import { SignInScreen } from './src/screens/SignIn';
import { SignUpScreen } from './src/screens/SignUp';
import { SplashScreen } from './src/screens/Splash';
import { VerifyEmailScreen } from './src/screens/VerifyEmail';

const App = () => {
  const auth = useAuth();
  const { screen, goToSignIn, goToSignUp } = useAuthFlow({
    isRestoring: auth.isRestoring,
    isAuthenticated: auth.session !== null,
    isAwaitingVerification: auth.pendingVerificationEmail.length > 0,
  });
  const [prefilledEmail, setPrefilledEmail] = useState('');

  const handleGoToSignIn = (email?: string): void => {
    setPrefilledEmail(email ?? '');
    goToSignIn();
  };

  const handleGoToSignUp = (): void => {
    setPrefilledEmail('');
    goToSignUp();
  };

  const handleSignOut = (): void => {
    void auth.signOutAccount().then(() => {
      setPrefilledEmail('');
      goToSignIn();
    });
  };

  return (
    <>
      <StatusBar style="dark" />
      {screen === 'splash' ? <SplashScreen onSignIn={handleGoToSignIn} onSignUp={handleGoToSignUp} /> : null}
      {screen === 'signIn' ? (
        <SignInScreen
          onGoToSignUp={handleGoToSignUp}
          onSignIn={auth.signInAccount}
          prefilledEmail={prefilledEmail}
        />
      ) : null}
      {screen === 'signUp' ? (
        <SignUpScreen onGoToSignIn={handleGoToSignIn} onSignUp={auth.signUpAccount} />
      ) : null}
      {screen === 'verifyEmail' ? (
        <VerifyEmailScreen
          email={auth.pendingVerificationEmail || prefilledEmail}
          onCheckVerification={auth.refreshVerification}
          onResend={auth.resendVerification}
          onSignOut={handleSignOut}
        />
      ) : null}
      {screen === 'authenticated' ? <AuthenticatedScreen onSignOut={handleSignOut} /> : null}
    </>
  );
};

export default App;
