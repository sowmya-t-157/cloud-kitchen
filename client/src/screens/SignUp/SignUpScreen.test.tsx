import { fireEvent, render } from '@testing-library/react-native';
import { authContent } from '../../constants/authContent';
import { SignUpScreen } from './SignUpScreen';

describe('SignUpScreen', () => {
  it('shows required, phone/email, and mismatch errors', () => {
    const { getByTestId, getByText } = render(<SignUpScreen onGoToSignIn={jest.fn()} />);

    fireEvent.press(getByTestId('sign-up-submit'));
    expect(getByText(authContent.validation.nameRequired)).toBeTruthy();
    expect(getByText(authContent.validation.phoneRequired)).toBeTruthy();
    expect(getByText(authContent.validation.emailRequired)).toBeTruthy();
    expect(getByText(authContent.validation.passwordRequired)).toBeTruthy();
    expect(getByText(authContent.validation.confirmPasswordRequired)).toBeTruthy();

    fireEvent.changeText(getByTestId('sign-up-name'), 'Test User');
    fireEvent.changeText(getByTestId('sign-up-phone'), '123');
    fireEvent.changeText(getByTestId('sign-up-email'), 'bad');
    fireEvent.changeText(getByTestId('sign-up-password'), 'secret1');
    fireEvent.changeText(getByTestId('sign-up-confirm-password'), 'secret2');
    fireEvent.press(getByTestId('sign-up-submit'));

    expect(getByText(authContent.validation.phoneInvalid)).toBeTruthy();
    expect(getByText(authContent.validation.emailInvalid)).toBeTruthy();
    expect(getByText(authContent.validation.passwordMismatch)).toBeTruthy();
  });

  it('navigates to sign in', () => {
    const onGoToSignIn = jest.fn();
    const { getByTestId } = render(<SignUpScreen onGoToSignIn={onGoToSignIn} />);
    fireEvent.press(getByTestId('sign-up-to-sign-in'));
    expect(onGoToSignIn).toHaveBeenCalledTimes(1);
  });
});
