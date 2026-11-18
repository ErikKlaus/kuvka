import { checkAssetLimits, planAssetOutput } from './optimizeAssets.ts';

const KB = 1024;

test('rejects a file above the size limit', () => {
  const result = checkAssetLimits({
    relativePath: 'questions/eiffel-tower.webp',
    folder: 'questions',
    widthPx: 640,
    heightPx: 480,
    sizeBytes: 41 * KB,
  });
  expect(result.ok).toBe(false);
  expect(result.errors.join(' ')).toContain('questions/eiffel-tower.webp');
  expect(result.errors.join(' ')).toContain('41');
});

test('rejects dimensions above the limit for the folder', () => {
  const result = checkAssetLimits({
    relativePath: 'flags/jp.svg',
    folder: 'flags',
    widthPx: 321,
    heightPx: 240,
    sizeBytes: 2 * KB,
  });
  expect(result.ok).toBe(false);
  expect(result.errors.join(' ')).toContain('321');
});

test('accepts a file within every limit', () => {
  const result = checkAssetLimits({
    relativePath: 'illustrations/hero.webp',
    folder: 'illustrations',
    widthPx: 720,
    heightPx: 720,
    sizeBytes: 50 * KB,
  });
  expect(result).toEqual({ ok: true, errors: [] });
});

test('rejects a file name that breaks the naming rule', () => {
  const result = checkAssetLimits({
    relativePath: 'questions/Eiffel_Tower.webp',
    folder: 'questions',
    widthPx: 10,
    heightPx: 10,
    sizeBytes: KB,
  });
  expect(result.ok).toBe(false);
});

test('plans webp output at quality 75 for questions and 80 for illustrations', () => {
  expect(planAssetOutput('questions/eiffel-tower.png')).toMatchObject({
    folder: 'questions',
    outputPath: 'questions/eiffel-tower.webp',
    format: 'webp',
    quality: 75,
  });
  expect(planAssetOutput('illustrations/hero.jpg')).toMatchObject({ quality: 80 });
});

test('keeps svg flags as svg and converts raster flags to webp', () => {
  expect(planAssetOutput('flags/jp.svg')).toMatchObject({
    format: 'svg',
    outputPath: 'flags/jp.svg',
  });
  expect(planAssetOutput('flags/id.png')).toMatchObject({
    format: 'webp',
    outputPath: 'flags/id.webp',
  });
});

test('returns null for a folder that is not a content folder', () => {
  expect(planAssetOutput('misc/readme.png')).toBeNull();
});
