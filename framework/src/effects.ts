import type { CSSProperties } from 'react';

const CONFETTI_COLORS = ['#ef4444', '#22c55e', '#facc15', '#3b82f6', '#ec4899'];

const random = (min: number, max: number): number => Math.random() * (max - min) + min;

// В тестовой среде (jsdom) matchMedia отсутствует, поэтому проверяем его наличие
export const prefersReducedMotion = (): boolean =>
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createSnowflakeStyles(count: number): CSSProperties[] {
  return Array.from(
    { length: count },
    () =>
      ({
        left: `${random(0, 100)}%`,
        '--size': `${random(4, 10)}px`,
        '--opacity': random(0.4, 0.9).toFixed(2),
        '--duration': `${random(8, 16)}s`,
        '--delay': `-${random(0, 16)}s`,
        '--drift': `${random(-40, 40)}px`,
      }) as CSSProperties,
  );
}

export function createConfettiStyles(count: number): CSSProperties[] {
  return Array.from(
    { length: count },
    () =>
      ({
        left: `${random(0, 100)}%`,
        '--color': CONFETTI_COLORS[Math.floor(random(0, CONFETTI_COLORS.length))],
        '--duration': `${random(2, 4)}s`,
        '--delay': `${random(0, 0.6)}s`,
        '--drift': `${random(-120, 120)}px`,
        '--spin': `${random(360, 1080)}deg`,
      }) as CSSProperties,
  );
}
