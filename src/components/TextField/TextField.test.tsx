import { render, screen } from '@testing-library/react-native';

import { TextField } from './TextField';

describe('TextField', () => {
  it('shows counter and error at 21 characters', async () => {
    const twentyOneChars = 'ABCDEFGHIJKLMNOPQRSTU';
    await render(
      <TextField
        label="Nama tampilan"
        value={twentyOneChars}
        maxCount={20}
        onChangeText={jest.fn()}
      />,
    );

    expect(screen.getByTestId('text-field-counter').props.children).toBe('21/20');
    expect(screen.getByTestId('text-field-error')).toBeTruthy();
    expect(screen.getByTestId('text-field').props.className).toContain('border-danger');
  });
});
