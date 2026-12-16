import { fireEvent, render } from '@testing-library/react-native';
import { authContent } from '../../constants/authContent';
import { SplashScreen } from './SplashScreen';

describe('SplashScreen', () => {
  it('renders brand and actions', () => {
    const onSignIn = jest.fn();
    const onSignUp = jest.fn();
    const { getByText, getByTestId } = render(<SplashScreen onSignIn={onSignIn} onSignUp={onSignUp} />);

    expect(getByText(authContent.splash.title)).toBeTruthy();
    expect(getByText(authContent.splash.subtitle)).toBeTruthy();

    fireEvent.press(getByTestId('splash-sign-in'));
    fireEvent.press(getByTestId('splash-sign-up'));

    expect(onSignIn).toHaveBeenCalledTimes(1);
    expect(onSignUp).toHaveBeenCalledTimes(1);
  });
});
