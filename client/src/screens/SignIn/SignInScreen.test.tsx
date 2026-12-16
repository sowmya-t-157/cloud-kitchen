import { fireEvent, render } from '@testing-library/react-native';
import { authContent } from '../../constants/authContent';
import { SignInScreen } from './SignInScreen';

describe('SignInScreen', () => {
  it('shows required and invalid email errors', () => {
    const { getByTestId, getByText, queryByText } = render(<SignInScreen onGoToSignUp={jest.fn()} />);

    fireEvent.press(getByTestId('sign-in-submit'));
    expect(getByText(authContent.validation.emailRequired)).toBeTruthy();
    expect(getByText(authContent.validation.passwordRequired)).toBeTruthy();

    fireEvent.changeText(getByTestId('sign-in-email'), 'bad-email');
    fireEvent.changeText(getByTestId('sign-in-password'), 'secret');
    fireEvent.press(getByTestId('sign-in-submit'));

    expect(getByText(authContent.validation.emailInvalid)).toBeTruthy();
    expect(queryByText(authContent.validation.passwordRequired)).toBeNull();
  });

  it('navigates to sign up', () => {
    const onGoToSignUp = jest.fn();
    const { getByTestId } = render(<SignInScreen onGoToSignUp={onGoToSignUp} />);
    fireEvent.press(getByTestId('sign-in-to-sign-up'));
    expect(onGoToSignUp).toHaveBeenCalledTimes(1);
  });
});
