export type TileState = {
  current: string;
  next: string;
  flipping: boolean;
  tick: number;
};

export type AnimationPlan = {
  index: number;
  from: string;
  target: string;
  sequence: string[];
  start: number;
  step: number;
  done: boolean;
};

export type TileUpdate = {
  index: number;
  current: string;
  next: string;
  done: boolean;
};

export type Timing = {
  flipMs: number;
  staggerMs: number;
  holdMs: number;
  flips: number;
  glyphs: string;
  order: SplitFlapOrder;
};

export type SplitFlapAlign = "left" | "center" | "right";

export type SplitFlapOrder = "left" | "right" | "center" | "random";

export type SplitFlapTileStyle = "board" | "minimal";

export interface SplitFlapTextProps {
  words?: string[];
  text?: string;
  flipDuration?: number;
  stagger?: number;
  cycleDelay?: number;
  charset?: "alpha" | "alphanumeric" | "numeric" | (string & {});
  flipsPerChar?: number;
  tileColor?: string;
  textColor?: string;
  tileRadius?: number | string;
  gap?: number | string;
  fontSize?: number | string;
  loop?: boolean;
  padTo?: number;
  align?: SplitFlapAlign;
  intro?: boolean;
  glare?: number;
  depth?: number;
  order?: SplitFlapOrder;
  tileStyle?: SplitFlapTileStyle;
  className?: string;
  style?: CSSProperties;
}
