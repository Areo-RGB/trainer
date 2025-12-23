import { Theme } from './types';

export const TIMER_CONSTANTS = {
  BEEP_FREQUENCY: 800,
  BEEP_DURATION: 0.2,
  DEFAULT_DURATION: 30,
  DURATION_STEP: 5,
  MIN_DURATION: 1,
  MIN_STEP_DURATION: 5,
} as const;

export const STORAGE_KEYS = {
  SEQUENCES: 'erik_timer_sequences',
} as const;

export const THEMES: Record<'blue' | 'orange', Theme> = {
  blue: {
    bar: 'bg-mutedBlue',
    icon: 'text-mutedBlue',
    btn: 'bg-mutedBlue',
    btnHover: 'hover:bg-[#406085]',
  },
  orange: {
    bar: 'bg-mutedOrange',
    icon: 'text-mutedOrange',
    btn: 'bg-mutedOrange',
    btnHover: 'hover:bg-[#C09060]',
  },
} as const;
