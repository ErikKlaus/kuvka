import { act, render, screen } from '@testing-library/react-native';

import { ArcadeHud } from './ArcadeHud';

describe('ArcadeHud', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-11-28T00:00:00.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('throttles score display to at most 4 updates per second', async () => {
    const { rerender } = await render(
      <ArcadeHud score={10} comboMultiplier={1} secondsLeft={30} />,
    );
    await act(async () => {
      jest.advanceTimersByTime(10);
    });
    expect(screen.getByTestId('arcade-hud-score').props.children).toBe('Score 10');

    await act(async () => {
      jest.advanceTimersByTime(50);
    });
    await rerender(<ArcadeHud score={20} comboMultiplier={2} secondsLeft={30} />);
    expect(screen.getByTestId('arcade-hud-score').props.children).toBe('Score 10');

    await act(async () => {
      jest.advanceTimersByTime(220);
    });
    expect(screen.getByTestId('arcade-hud-score').props.children).toBe('Score 20');
  });
});
