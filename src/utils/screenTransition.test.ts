import { getScreenAnimation } from './screenTransition';

describe('getScreenAnimation', () => {
  it('mematikan animasi transisi saat Lite Mode aktif dan memakai fade saat normal', () => {
    expect(getScreenAnimation(true)).toBe('none');
    expect(getScreenAnimation(false)).toBe('fade');
  });
});
