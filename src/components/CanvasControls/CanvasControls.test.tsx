import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import {
  BrushButton,
  CanvasFrame,
  ColorButton,
  ReactionButton,
  STROKE_COLOR_IDS,
} from './CanvasControls';

describe('CanvasControls', () => {
  it('marks the selected color and renders brush, reaction, and frame', async () => {
    const onColor = jest.fn();
    const onBrush = jest.fn();
    const onReact = jest.fn();

    await render(
      <>
        <CanvasFrame>
          <Text>Kanvas</Text>
        </CanvasFrame>
        {STROKE_COLOR_IDS.map((colorId) => (
          <ColorButton
            key={colorId}
            colorId={colorId}
            selected={colorId === 'pink'}
            onPress={onColor}
          />
        ))}
        <BrushButton size="thin" selected onPress={onBrush} />
        <BrushButton size="thick" selected={false} onPress={onBrush} />
        <ReactionButton reaction="cute" selected onPress={onReact} />
        <ReactionButton reaction="lol" selected={false} onPress={onReact} />
        <ReactionButton reaction="masterpiece" selected={false} onPress={onReact} />
      </>,
    );

    expect(screen.getByTestId('color-button-pink').props.accessibilityState).toEqual({
      selected: true,
    });
    expect(screen.getByTestId('color-button-plum').props.accessibilityState).toEqual({
      selected: false,
    });

    fireEvent.press(screen.getByTestId('color-button-blue'));
    expect(onColor).toHaveBeenCalledWith('blue');

    fireEvent.press(screen.getByTestId('brush-button-thick'));
    expect(onBrush).toHaveBeenCalledWith('thick');

    fireEvent.press(screen.getByTestId('reaction-button-masterpiece'));
    expect(onReact).toHaveBeenCalledWith('masterpiece');
  });
});
