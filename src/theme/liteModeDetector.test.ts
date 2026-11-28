import { BYTES_PER_GB } from '@constants/app/performance';

import { shouldEnableLiteMode } from './liteModeDetector';

describe('shouldEnableLiteMode', () => {
  it('enables lite mode when device memory is 3 GB or less', () => {
    expect(shouldEnableLiteMode(2 * BYTES_PER_GB, 2023, false)).toBe(true);
    expect(shouldEnableLiteMode(3 * BYTES_PER_GB, 2023, false)).toBe(true);
  });

  it('enables lite mode when device year class is 2018 or older', () => {
    expect(shouldEnableLiteMode(6 * BYTES_PER_GB, 2018, false)).toBe(true);
    expect(shouldEnableLiteMode(6 * BYTES_PER_GB, 2016, false)).toBe(true);
  });

  it('enables lite mode when system reduce motion is enabled', () => {
    expect(shouldEnableLiteMode(8 * BYTES_PER_GB, 2024, true)).toBe(true);
  });

  it('disables lite mode on capable devices without reduce motion', () => {
    expect(shouldEnableLiteMode(6 * BYTES_PER_GB, 2022, false)).toBe(false);
    expect(shouldEnableLiteMode(null, null, false)).toBe(false);
  });
});
