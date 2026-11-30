export interface LightfallProps {
  className?: string;
  dpr?: number;
  paused?: boolean;
  colors?: string[];
  backgroundColor?: string;
  speed?: number;
  streakCount?: number;
  streakWidth?: number;
  streakLength?: number;
  glow?: number;
  density?: number;
  twinkle?: number;
  zoom?: number;
  backgroundGlow?: number;
  opacity?: number;
  mouseInteraction?: boolean;
  mouseStrength?: number;
  mouseRadius?: number;
  mouseDampening?: number;
  mixBlendMode?: string;
}

export type RGB = [number, number, number];

export interface Uniforms {
  iResolution: { value: [number, number, number] };
  iMouse: { value: [number, number] };
  iTime: { value: number };
  uColor0: { value: RGB };
  uColor1: { value: RGB };
  uColor2: { value: RGB };
  uColor3: { value: RGB };
  uColor4: { value: RGB };
  uColor5: { value: RGB };
  uColor6: { value: RGB };
  uColor7: { value: RGB };
  uColorCount: { value: number };
  uBgColor: { value: RGB };
  uMouseColor: { value: RGB };
  uSpeed: { value: number };
  uStreakCount: { value: number };
  uStreakWidth: { value: number };
  uStreakLength: { value: number };
  uGlow: { value: number };
  uDensity: { value: number };
  uTwinkle: { value: number };
  uZoom: { value: number };
  uBgGlow: { value: number };
  uOpacity: { value: number };
  uMouseEnabled: { value: number };
  uMouseStrength: { value: number };
  uMouseRadius: { value: number };
}
