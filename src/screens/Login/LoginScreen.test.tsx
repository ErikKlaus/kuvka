import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { LoginScreen } from './LoginScreen';

describe('LoginScreen', () => {
  it('calls signInWithGoogle on press and blocks a second tap while loading', async () => {
    const resolvers: (() => void)[] = [];
    const onSignIn = jest.fn(
      () =>
        new Promise<void>((resolve) => {
          resolvers.push(resolve);
        }),
    );

    await render(<LoginScreen onSignInWithGoogle={onSignIn} />);
    const btn = screen.getByTestId('login-google-btn');

    await fireEvent.press(btn);
    await fireEvent.press(btn);

    expect(onSignIn).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('loading-dots')).toBeTruthy();

    resolvers[0]?.();
  });

  it('renders the retry action in LoginFailedState (N2)', async () => {
    const onSignIn = jest.fn().mockResolvedValue(undefined);
    await render(<LoginScreen onSignInWithGoogle={onSignIn} errorCode="AUTH_FAILED" />);

    expect(screen.getByText(COPY.auth.title)).toBeTruthy();
    await fireEvent.press(screen.getByTestId('login-retry-btn'));
    expect(onSignIn).toHaveBeenCalledTimes(1);
  });
});
