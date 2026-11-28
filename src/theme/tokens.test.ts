import { TOKENS } from './tokens';

const DESIGN_TABLE_TOKENS = [
  'pink-50',
  'pink-100',
  'pink-200',
  'pink-300',
  'pink-400',
  'pink-500',
  'plum-900',
  'plum-600',
  'cream',
  'periwinkle-300',
  'butter-300',
  'mint-300',
  'lavender-200',
  'success',
  'warning',
  'danger',
] as const;

describe('theme tokens', () => {
  it('exposes every token from the design table', () => {
    for (const key of DESIGN_TABLE_TOKENS) {
      expect(TOKENS.palette[key]).toMatch(/^#[0-9A-F]{6}$/);
    }
    expect(TOKENS.fontFamily.display).toBe('LilitaOne');
    expect(TOKENS.fontFamily.textMedium).toBe('PlusJakartaSans-Medium');
    expect(TOKENS.fontFamily.textBold).toBe('PlusJakartaSans-Bold');
    expect(TOKENS.radius.card).toBe(24);
    expect(TOKENS.radius.pill).toBe(9999);
    expect(Object.values(TOKENS.spacing)).toEqual([4, 8, 12, 16, 24, 32, 48]);
  });
});
