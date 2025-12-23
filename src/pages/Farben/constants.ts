import { ColorConfig, ColorType, ColorTypeValue } from './types';

export const COLORS: Record<ColorTypeValue, ColorConfig> = {
  [ColorType.White]: {
    id: ColorType.White,
    label: 'White',
    bgClass: 'bg-white',
    textClass: 'text-slate-900',
  },
  [ColorType.Red]: {
    id: ColorType.Red,
    label: 'Red',
    bgClass: 'bg-red-600',
    textClass: 'text-white',
  },
  [ColorType.Blue]: {
    id: ColorType.Blue,
    label: 'Blue',
    bgClass: 'bg-blue-600',
    textClass: 'text-white',
  },
  [ColorType.Green]: {
    id: ColorType.Green,
    label: 'Green',
    bgClass: 'bg-green-600',
    textClass: 'text-white',
  },
};

export const COLOR_KEYS = Object.values(ColorType);
