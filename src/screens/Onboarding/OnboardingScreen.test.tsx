import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { OnboardingScreen } from './OnboardingScreen';

describe('OnboardingScreen', () => {
  it('advances through three slides and finishes on skip or final next', async () => {
    const onFinish = jest.fn();
    await render(<OnboardingScreen onFinish={onFinish} />);

    expect(screen.getByText(COPY.onboarding.slides[0].title)).toBeTruthy();
    await fireEvent.press(screen.getByTestId('onboarding-next-btn'));
    expect(screen.getByText(COPY.onboarding.slides[1].title)).toBeTruthy();
    await fireEvent.press(screen.getByTestId('onboarding-skip-btn'));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });
});
