import { StatusBar } from 'expo-status-bar';
import { useAuthFlow } from './src/hooks/useAuthFlow';
import { SignInScreen } from './src/screens/SignIn';
import { SignUpScreen } from './src/screens/SignUp';
import { SplashScreen } from './src/screens/Splash';

const App = () => {
  const { screen, goToSignIn, goToSignUp } = useAuthFlow();

  return (
    <>
      <StatusBar style="dark" />
      {screen === 'splash' ? <SplashScreen onSignIn={goToSignIn} onSignUp={goToSignUp} /> : null}
      {screen === 'signIn' ? <SignInScreen onGoToSignUp={goToSignUp} /> : null}
      {screen === 'signUp' ? <SignUpScreen onGoToSignIn={goToSignIn} /> : null}
    </>
  );
};

export default App;
