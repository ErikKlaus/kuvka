import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { ConfirmDialog } from './ConfirmDialog';

describe('ConfirmDialog', () => {
  it('renders the safe action as primary', async () => {
    const onSafe = jest.fn();
    const onDestructive = jest.fn();
    const copy = COPY.confirmations.deleteDrawing;

    await render(
      <ConfirmDialog
        visible
        title={copy.title}
        body={copy.body('Kucing', 'Dimas')}
        safeLabel={copy.safe}
        destructiveLabel={copy.destructive}
        onSafe={onSafe}
        onDestructive={onDestructive}
      />,
    );

    const safeBtn = screen.getByTestId('confirm-safe-btn');
    const destructiveBtn = screen.getByTestId('confirm-destructive-btn');

    expect(safeBtn.props.className).toContain('bg-pink-400');
    expect(destructiveBtn.props.className).toContain('border-danger');

    fireEvent.press(safeBtn);
    expect(onSafe).toHaveBeenCalledTimes(1);

    fireEvent.press(destructiveBtn);
    expect(onDestructive).toHaveBeenCalledTimes(1);
  });
});
