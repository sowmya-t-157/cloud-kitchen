import { act, renderHook } from '@testing-library/react-native';
import { useAuthFlow } from './useAuthFlow';

describe('useAuthFlow', () => {
  it('starts on splash while restoring, then switches screens', () => {
    const { result, rerender } = renderHook(
      (props: { isRestoring: boolean; isAuthenticated: boolean; isAwaitingVerification: boolean }) => useAuthFlow(props),
      { initialProps: { isRestoring: true, isAuthenticated: false, isAwaitingVerification: false } },
    );

    expect(result.current.screen).toBe('splash');

    rerender({ isRestoring: false, isAuthenticated: false, isAwaitingVerification: false });
    expect(result.current.screen).toBe('signIn');

    rerender({ isRestoring: false, isAuthenticated: false, isAwaitingVerification: true });
    expect(result.current.screen).toBe('verifyEmail');

    rerender({ isRestoring: false, isAuthenticated: true, isAwaitingVerification: false });
    expect(result.current.screen).toBe('authenticated');
  });

  it('exposes manual navigation actions', () => {
    const { result } = renderHook(() =>
      useAuthFlow({ isRestoring: false, isAuthenticated: false, isAwaitingVerification: false }),
    );

    act(() => result.current.goToSignUp());
    expect(result.current.screen).toBe('signUp');

    act(() => result.current.goToSignIn());
    expect(result.current.screen).toBe('signIn');

    act(() => result.current.goToSplash());
    expect(result.current.screen).toBe('splash');

    act(() => result.current.goToVerifyEmail());
    expect(result.current.screen).toBe('verifyEmail');

    act(() => result.current.goToAuthenticated());
    expect(result.current.screen).toBe('authenticated');
  });
});
