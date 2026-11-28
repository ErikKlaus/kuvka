import { fireEvent, render } from '@testing-library/react-native';

import { ThisOrThatView } from './ThisOrThatView';

describe('ThisOrThatView', () => {
  it('merender dua pilihan bertumpuk dengan cip or dan persentase kekompakan', async () => {
    const onSelect = jest.fn();
    const { getByText } = await render(
      <ThisOrThatView
        prompt="Pantai atau gunung?"
        options={[
          { id: 'o1', title: 'Pantai' },
          { id: 'o2', title: 'Gunung' },
        ]}
        compatibilityPct={80}
        onSelect={onSelect}
      />,
    );

    expect(getByText('or')).toBeTruthy();
    expect(getByText('Kalian 80% kompak!')).toBeTruthy();
    await fireEvent.press(getByText('Pantai'));
    expect(onSelect).toHaveBeenCalledWith('o1');
  });
});
