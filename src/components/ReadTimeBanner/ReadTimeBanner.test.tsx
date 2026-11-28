import { act, render, screen } from '@testing-library/react-native';

import { ReadTimeBanner } from './ReadTimeBanner';

describe('ReadTimeBanner', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-11-28T00:00:00.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('hides the timer bar until read time ends', async () => {
    const now = Date.now();
    await render(
      <ReadTimeBanner answersOpenMs={now + 3000} deadlineMs={now + 33000} durationMs={30000} />,
    );

    expect(screen.getByTestId('read-time-banner')).toBeTruthy();
    expect(screen.queryByTestId('timer-bar')).toBeNull();

    await act(async () => {
      jest.advanceTimersByTime(3000);
    });

    expect(screen.queryByTestId('read-time-banner')).toBeNull();
    expect(screen.getByTestId('timer-bar')).toBeTruthy();
  });
});
