import { act, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { CountdownScreen } from './CountdownScreen';

describe('CountdownScreen', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('shows Get Ready, counts 3 2 1 Go, and transitions automatically', async () => {
    const onComplete = jest.fn();
    await render(<CountdownScreen onComplete={onComplete} />);

    expect(screen.getByText(COPY.countdown.getReady)).toBeTruthy();
    expect(screen.getByTestId('countdown-value').props.children).toBe('3');

    await act(async () => {
      jest.advanceTimersByTime(3000);
    });
    expect(screen.getByTestId('countdown-value').props.children).toBe(COPY.countdown.go);

    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
