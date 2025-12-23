export interface Theme {
  bar: string;
  icon: string;
  btn: string;
  btnHover: string;
}

export interface Step {
  id: string | number;
  duration: number;
}

export interface Sequence {
  id: string;
  name: string;
  steps: Step[];
  loop: boolean;
  loopCount?: number;
}
