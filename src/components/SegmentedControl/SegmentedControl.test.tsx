import { fireEvent, render, screen } from '@testing-library/react-native';

import { SegmentedControl } from './SegmentedControl';

describe('SegmentedControl', () => {
  it('skips disabled options', async () => {
    const onChange = jest.fn();
    await render(
      <SegmentedControl
        value={5}
        onChange={onChange}
        options={[
          { value: 5, label: '5' },
          { value: 10, label: '10' },
          { value: 15, label: '15', disabled: true },
        ]}
      />,
    );

    fireEvent.press(screen.getByTestId('segmented-control-option-15'));
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.press(screen.getByTestId('segmented-control-option-10'));
    expect(onChange).toHaveBeenCalledWith(10);
  });
});
