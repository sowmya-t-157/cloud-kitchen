import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { authContent } from '../../constants/authContent';
import { AuthResult } from '../../types/auth.types';

jest.mock('../../services/auth/authService', () => ({
  isAuthFailure: (error: unknown): boolean => error instanceof Error && 'code' in error,
}));
import { SignInScreen } from './SignInScreen';

describe('SignInScreen', () => {
  it('shows required and invalid email errors', () => {
    const { getByTestId, getByText, queryByText } = render(<SignInScreen onGoToSignUp={jest.fn()} />);

    fireEvent.press(getByTestId('sign-in-submit'));
    expect(getByText(authContent.validation.emailRequired)).toBeTruthy();
    expect(getByText(authContent.validation.passwordRequired)).toBeTruthy();

    fireEvent.changeText(getByTestId('sign-in-email'), 'jane@yahoo.com');
    fireEvent.changeText(getByTestId('sign-in-password'), 'secret');
    fireEvent.press(getByTestId('sign-in-submit'));

    expect(getByText(authContent.validation.emailInvalid)).toBeTruthy();
    expect(queryByText(authContent.validation.passwordRequired)).toBeNull();
  });

  it('clears a field error when the value is corrected', () => {
    const { getByTestId, getByText, queryByText } = render(<SignInScreen onGoToSignUp={jest.fn()} />);

    fireEvent.press(getByTestId('sign-in-submit'));
    expect(getByText(authContent.validation.emailRequired)).toBeTruthy();
    fireEvent.changeText(getByTestId('sign-in-email'), 'jane@gmail.com');
    expect(queryByText(authContent.validation.emailRequired)).toBeNull();
    expect(getByText(authContent.validation.passwordRequired)).toBeTruthy();
  });

  it('navigates to sign up', () => {
    const onGoToSignUp = jest.fn();
    const { getByTestId } = render(<SignInScreen onGoToSignUp={onGoToSignUp} />);
    fireEvent.press(getByTestId('sign-in-to-sign-up'));
    expect(onGoToSignUp).toHaveBeenCalledTimes(1);
  });

  it('authenticates with the entered credentials', async () => {
    const onSignIn = jest.fn(async () => ({ ok: true }) as AuthResult);
    const { getByTestId } = render(<SignInScreen onGoToSignUp={jest.fn()} onSignIn={onSignIn} />);

    fireEvent.changeText(getByTestId('sign-in-email'), 'jane@gmail.com');
    fireEvent.changeText(getByTestId('sign-in-password'), 'secret123');
    fireEvent.press(getByTestId('sign-in-submit'));

    await waitFor(() => expect(onSignIn).toHaveBeenCalledWith('jane@gmail.com', 'secret123'));
  });

  it('shows one generic message for incorrect credentials', async () => {
    const onSignIn = jest.fn(async () => ({ ok: false, code: 'credentialsInvalid' }) as AuthResult);
    const { getByTestId, getByText } = render(<SignInScreen onGoToSignUp={jest.fn()} onSignIn={onSignIn} />);

    fireEvent.changeText(getByTestId('sign-in-email'), 'jane@gmail.com');
    fireEvent.changeText(getByTestId('sign-in-password'), 'wrongpass');
    fireEvent.press(getByTestId('sign-in-submit'));

    await waitFor(() => expect(getByText(authContent.validation.credentialsInvalid)).toBeTruthy());
  });

  it('shows the throttle message when attempts are paused', async () => {
    const onSignIn = jest.fn(async () => ({ ok: false, code: 'tooManyAttempts' }) as AuthResult);
    const { getByTestId, getByText } = render(<SignInScreen onGoToSignUp={jest.fn()} onSignIn={onSignIn} />);

    fireEvent.changeText(getByTestId('sign-in-email'), 'jane@gmail.com');
    fireEvent.changeText(getByTestId('sign-in-password'), 'secret123');
    fireEvent.press(getByTestId('sign-in-submit'));

    await waitFor(() => expect(getByText(authContent.validation.tooManyAttempts)).toBeTruthy());
  });

  it('shows verification message when email is not verified', async () => {
    const onSignIn = jest.fn(async () => ({ ok: false, code: 'emailNotVerified' }) as AuthResult);
    const { getByTestId, getByText } = render(<SignInScreen onGoToSignUp={jest.fn()} onSignIn={onSignIn} />);

    fireEvent.changeText(getByTestId('sign-in-email'), 'jane@gmail.com');
    fireEvent.changeText(getByTestId('sign-in-password'), 'secret123');
    fireEvent.press(getByTestId('sign-in-submit'));

    await waitFor(() => expect(getByText(authContent.validation.emailNotVerified)).toBeTruthy());
  });

  it('shows a processing state while signing in', async () => {
    let finish: (result: AuthResult) => void = () => undefined;
    const onSignIn = jest.fn(() => new Promise<AuthResult>((resolve) => { finish = resolve; }));
    const { getByTestId, getByText } = render(<SignInScreen onGoToSignUp={jest.fn()} onSignIn={onSignIn} />);

    fireEvent.changeText(getByTestId('sign-in-email'), 'jane@gmail.com');
    fireEvent.changeText(getByTestId('sign-in-password'), 'secret123');
    fireEvent.press(getByTestId('sign-in-submit'));

    expect(getByText(authContent.validation.processing)).toBeTruthy();
    finish({ ok: true });
    await waitFor(() => expect(onSignIn).toHaveBeenCalledTimes(1));
  });
});
