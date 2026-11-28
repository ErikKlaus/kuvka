import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { DeviceSettingsProvider } from '@theme/DeviceSettingsProvider';
import { ThemeProvider } from '@theme/ThemeProvider';
import { FinalResultScreen } from './FinalResultScreen';

describe('FinalResultScreen', () => {
  it('shows Seri nih on equal scores and skips confetti in Lite Mode', async () => {
    const onPlayAgain = jest.fn();
    const onBackHome = jest.fn();

    await render(
      <DeviceSettingsProvider initialSettings={{ liteMode: 'ON' }}>
        <ThemeProvider detector={async () => true}>
          <FinalResultScreen
            isDraw
            isHost
            standings={[
              { id: 'p1', name: 'Sari', score: 600 },
              { id: 'p2', name: 'Dimas', score: 600 },
            ]}
            onPlayAgain={onPlayAgain}
            onBackHome={onBackHome}
          />
        </ThemeProvider>
      </DeviceSettingsProvider>,
    );

    expect(screen.getByText(COPY.results.draw)).toBeTruthy();
    expect(screen.queryByTestId('confetti')).toBeNull();

    await fireEvent.press(screen.getByTestId('final-play-again-btn'));
    await fireEvent.press(screen.getByTestId('final-home-btn'));
    expect(onPlayAgain).toHaveBeenCalledTimes(1);
    expect(onBackHome).toHaveBeenCalledTimes(1);
  });
});
