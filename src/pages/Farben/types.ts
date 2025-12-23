export const ColorType = {
  White: 'white',
  Red: 'red',
  Blue: 'blue',
  Green: 'green',
} as const;

export type ColorTypeValue = typeof ColorType[keyof typeof ColorType];

export interface ColorConfig {
  id: ColorTypeValue;
  label: string;
  bgClass: string;
  textClass: string;
}
