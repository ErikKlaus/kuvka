// Jeda per item dan batas total dalam milidetik
export const Stagger = {
  list: { step: 40, max: 240 },
  options: { step: 50, max: 200 },
  players: { step: 60, max: 240 },
  chips: { step: 30, max: 180 },
  grid: { step: 35, max: 280 },
  hud: { step: 50, max: 150 },
} as const;

// Nama pola stagger
export type StaggerKey = keyof typeof Stagger;

// Jeda item ke-index, dibatasi max, O(1)
export function staggerDelay(index: number, step: number, max: number): number {
  if (index <= 0) return 0;
  return Math.min(index * step, max);
}

// Jeda item ke-index memakai pola bernama
export function staggerFor(key: StaggerKey, index: number): number {
  const { step, max } = Stagger[key];
  return staggerDelay(index, step, max);
}
