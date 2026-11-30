import type { StyleValue } from "vue";

export type Pattern = "bayer" | "noise" | "atkinson" | "floyd" | "lines";

export type Palette = "duotone" | "rgb";

export type Fit = "contain" | "cover";

export type Kernel = [number, number, number][];

export type Rgb = [number, number, number];

export type DitherVeilSettings = Required<Omit<DitherVeilProps, "src" | "className" | "style">>;

export interface DitherVeilProps {
  src?: string;
  fit?: Fit;
  pattern?: Pattern;
  pixelSize?: number;
  levels?: number;
  palette?: Palette;
  inkColor?: string;
  paperColor?: string;
  contrast?: number;
  brightness?: number;
  revealRadius?: number;
  softness?: number;
  linger?: number;
  rimColor?: string;
  rim?: number;
  reverse?: boolean;
  wander?: boolean;
  clickBurst?: boolean;
  className?: string;
  style?: StyleValue;
}
