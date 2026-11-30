import type { CSSProperties } from "vue";

export interface GlowCursorProps {
  color?: string;
  secondaryColor?: string;
  intensity?: number;
  trailWidth?: number;
  linger?: number;
  glow?: number;
  hotspot?: number;
  followSpeed?: number;
  grain?: number;
  clickBurst?: boolean;
  quality?: "low" | "medium" | "high";
  theme?: "dark" | "light";
  blendMode?: CSSProperties["mixBlendMode"];
  maxDevicePixelRatio?: number;
  enabled?: boolean;
  className?: string;
}

export type Quality = "low" | "medium" | "high";

export type GlowCursorSettings = {
  color: string;
  secondaryColor: string;
  intensity: number;
  trailWidth: number;
  linger: number;
  glow: number;
  hotspot: number;
  followSpeed: number;
  grain: number;
  clickBurst: boolean;
  quality: Quality;
  theme: "dark" | "light";
  maxDevicePixelRatio: number;
  enabled: boolean;
};

export type Target = {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  texel: [number, number];
};

export type Pair = {
  readonly read: Target;
  readonly write: Target;
  swap: () => void;
  targets: () => Target[];
};

export type Targets = {
  velocity: Pair;
  dye: Pair;
  forward: Target;
  back: Target;
  pressure: Pair;
  divergence: Target;
  bloom: Target[];
};

export type Pass = {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
};
