import { render, screen } from '@testing-library/react-native';

import { TimerBar, computeRemainingFraction } from './TimerBar';

describe('TimerBar', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-11-28T00:00:00.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('computes remaining time from server offset', async () => {
    const now = Date.now();
    const deadlineMs = now + 10000;
    const serverOffsetMs = 4000;

    expect(computeRemainingFraction(deadlineMs, 10000, now, serverOffsetMs)).toBe(0.6);

    await render(
      <TimerBar deadlineMs={deadlineMs} durationMs={10000} serverOffsetMs={serverOffsetMs} />,
    );
    expect(screen.getByTestId('timer-bar-seconds').props.children).toBe('6');
  });
});
