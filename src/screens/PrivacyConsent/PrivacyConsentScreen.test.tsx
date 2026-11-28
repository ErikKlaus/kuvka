import { fireEvent, render, screen } from '@testing-library/react-native';

import { PrivacyConsentScreen } from './PrivacyConsentScreen';

describe('PrivacyConsentScreen', () => {
  it('blocks accept until checked and declining consent signs the player out', async () => {
    const onAccept = jest.fn();
    const onDecline = jest.fn();
    await render(<PrivacyConsentScreen onAccept={onAccept} onDecline={onDecline} />);

    await fireEvent.press(screen.getByTestId('privacy-accept-btn'));
    expect(onAccept).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByTestId('privacy-checkbox'));
    await fireEvent.press(screen.getByTestId('privacy-accept-btn'));
    expect(onAccept).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByTestId('privacy-decline-btn'));
    expect(onDecline).toHaveBeenCalledTimes(1);
  });
});
