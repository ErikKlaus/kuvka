import { render, screen } from '@testing-library/react-native';

import { StepIndicator } from './StepIndicator';

describe('StepIndicator', () => {
  it('marks the active step', async () => {
    await render(<StepIndicator current={1} total={2} />);

    expect(screen.getByText('Step 1/2')).toBeTruthy();
    expect(screen.getByTestId('step-pill-1').props.accessibilityState).toEqual({ selected: true });
    expect(screen.getByTestId('step-pill-2').props.accessibilityState).toEqual({ selected: false });
  });
});
