import { fireEvent, render, waitFor } from '@testing-library/react-native';
import App from './App';
import * as authService from './src/services/auth/authService';

jest.mock('./src/services/auth/authService', () => ({
  EMPTY_THROTTLE: { failedCount: 0, pauseUntil: null },
  subscribeToAuthSession: jest.fn(),
  readThrottle: jest.fn(),
  signUp: jest.fn(),
  signIn: jest.fn(),
  signOut: jest.fn(),
  reloadSession: jest.fn(),
  resendVerificationEmail: jest.fn(),
  isAuthFailure: jest.fn(
    (error: unknown): boolean => error instanceof Error && 'code' in error && typeof (error as { code?: unknown }).code === 'string',
  ),
}));

const session = { uid: 'u1', email: 'jane@gmail.com', emailVerified: true };

beforeEach(() => {
  jest.clearAllMocks();
  (authService.readThrottle as jest.Mock).mockResolvedValue(authService.EMPTY_THROTTLE);
  (authService.signOut as jest.Mock).mockResolvedValue(undefined);
});

describe('App auth routing', () => {
  it('opens directly in the authenticated view when a verified session exists', async () => {
    (authService.subscribeToAuthSession as jest.Mock).mockImplementation((cb) => { cb(session, ''); return jest.fn(); });
    const { getByTestId, queryByTestId } = render(<App />);

    await waitFor(() => expect(getByTestId('sign-out')).toBeTruthy());
    expect(queryByTestId('splash-sign-in')).toBeNull();
    expect(queryByTestId('sign-in-submit')).toBeNull();
  });

  it('shows verification screen for an unverified signed-in user', async () => {
    (authService.subscribeToAuthSession as jest.Mock).mockImplementation((cb) => { cb(null, 'jane@gmail.com'); return jest.fn(); });
    const { getByTestId } = render(<App />);

    await waitFor(() => expect(getByTestId('verify-email-check')).toBeTruthy());
  });

  it('returns to the auth entry point after sign out', async () => {
    (authService.subscribeToAuthSession as jest.Mock).mockImplementation((cb) => { cb(session, ''); return jest.fn(); });
    const { getByTestId } = render(<App />);
    await waitFor(() => expect(getByTestId('sign-out')).toBeTruthy());

    fireEvent.press(getByTestId('sign-out'));

    await waitFor(() => expect(getByTestId('sign-in-submit')).toBeTruthy());
    expect(authService.signOut).toHaveBeenCalledTimes(1);
  });

  it('shows the sign-in entry point when no session exists', async () => {
    (authService.subscribeToAuthSession as jest.Mock).mockImplementation((cb) => { cb(null, ''); return jest.fn(); });
    const { getByTestId } = render(<App />);

    await waitFor(() => expect(getByTestId('sign-in-submit')).toBeTruthy());
  });
});
