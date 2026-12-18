import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { ReactElement } from 'react';
import { authContent } from '../../constants/authContent';
import { AuthResult } from '../../types/auth.types';

jest.mock('../../services/auth/authService', () => ({
  isAuthFailure: (error: unknown): boolean => error instanceof Error && 'code' in error,
}));
import { SignUpScreen } from './SignUpScreen';

const fillValidForm = (getByTestId: (id: string) => ReactElement): void => {
  fireEvent.changeText(getByTestId('sign-up-name'), 'Jane Doe');
  fireEvent.changeText(getByTestId('sign-up-phone'), '+1 555 555 5555');
  fireEvent.changeText(getByTestId('sign-up-email'), 'jane@gmail.com');
  fireEvent.changeText(getByTestId('sign-up-password'), 'secret123');
  fireEvent.changeText(getByTestId('sign-up-confirm-password'), 'secret123');
};

describe('SignUpScreen', () => {
  it('shows required and mismatch errors', () => {
    const { getByTestId, getByText } = render(<SignUpScreen onGoToSignIn={jest.fn()} />);

    fireEvent.press(getByTestId('sign-up-submit'));
    expect(getByText(authContent.validation.nameRequired)).toBeTruthy();

    fireEvent.changeText(getByTestId('sign-up-name'), 'Jane Doe');
    fireEvent.changeText(getByTestId('sign-up-phone'), '+1 555 555 5555');
    fireEvent.changeText(getByTestId('sign-up-email'), 'jane@yahoo.com');
    fireEvent.changeText(getByTestId('sign-up-password'), 'secret123');
    fireEvent.changeText(getByTestId('sign-up-confirm-password'), 'secret124');
    fireEvent.press(getByTestId('sign-up-submit'));

    expect(getByText(authContent.validation.emailInvalid)).toBeTruthy();
    expect(getByText(authContent.validation.passwordMismatch)).toBeTruthy();
  });

  it('clears a corrected field error while keeping other errors visible', () => {
    const { getByTestId, getByText, queryByText } = render(<SignUpScreen onGoToSignIn={jest.fn()} />);

    fireEvent.press(getByTestId('sign-up-submit'));
    fireEvent.changeText(getByTestId('sign-up-name'), 'Jane Doe');
    expect(queryByText(authContent.validation.nameRequired)).toBeNull();
    expect(getByText(authContent.validation.phoneRequired)).toBeTruthy();
    expect(getByTestId('sign-up-name').props.value).toBe('Jane Doe');
  });

  it('navigates to sign in', () => {
    const onGoToSignIn = jest.fn();
    const { getByTestId } = render(<SignUpScreen onGoToSignIn={onGoToSignIn} />);
    fireEvent.press(getByTestId('sign-up-to-sign-in'));
    expect(onGoToSignIn).toHaveBeenCalledTimes(1);
  });

  it('submits valid registration details', async () => {
    const onSignUp = jest.fn(async () => ({ ok: true }) as AuthResult);
    const { getByTestId } = render(<SignUpScreen onGoToSignIn={jest.fn()} onSignUp={onSignUp} />);

    fillValidForm(getByTestId);
    fireEvent.press(getByTestId('sign-up-submit'));

    await waitFor(() => expect(onSignUp).toHaveBeenCalledWith({
      name: 'Jane Doe',
      phone: '+1 555 555 5555',
      email: 'jane@gmail.com',
      password: 'secret123',
    }));
  });

  it('shows a duplicate error and keeps the form values', async () => {
    const onSignUp = jest.fn(async () => ({ ok: false, code: 'emailDuplicate' }) as AuthResult);
    const { getByTestId, getByText } = render(<SignUpScreen onGoToSignIn={jest.fn()} onSignUp={onSignUp} />);

    fillValidForm(getByTestId);
    fireEvent.press(getByTestId('sign-up-submit'));

    await waitFor(() => expect(getByText(authContent.validation.emailDuplicate)).toBeTruthy());
    expect(getByTestId('sign-up-name').props.value).toBe('Jane Doe');
    expect(getByTestId('sign-up-email').props.value).toBe('jane@gmail.com');
  });

  it('shows a processing state while registering', async () => {
    let finish: (result: AuthResult) => void = () => undefined;
    const onSignUp = jest.fn(() => new Promise<AuthResult>((resolve) => { finish = resolve; }));
    const { getByTestId, getByText } = render(<SignUpScreen onGoToSignIn={jest.fn()} onSignUp={onSignUp} />);

    fillValidForm(getByTestId);
    fireEvent.press(getByTestId('sign-up-submit'));

    expect(getByText(authContent.validation.processing)).toBeTruthy();
    finish({ ok: true });
    await waitFor(() => expect(onSignUp).toHaveBeenCalledTimes(1));
  });
});
