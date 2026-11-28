import { render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { ErrorBoundary } from './ErrorBoundary';

// Komponen tiruan yang selalu melempar galat untuk menguji ErrorBoundary.
function Bomb(): never {
  throw new Error('boom');
}

describe('ErrorBoundary', () => {
  it('shows the fallback screen when a child throws', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    await render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );

    expect(screen.getByTestId('error-boundary-fallback')).toBeTruthy();
    expect(screen.getByText(COPY.serverError.title)).toBeTruthy();
    expect(screen.getByText(COPY.serverError.retry)).toBeTruthy();
    expect(screen.getByText(COPY.serverError.home)).toBeTruthy();

    errorSpy.mockRestore();
  });
});
