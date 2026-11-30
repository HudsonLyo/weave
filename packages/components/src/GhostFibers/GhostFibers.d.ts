export interface ColorUniform {
  value: Float32Array;
}

export interface ScalarUniform {
  value: number;
}
export interface Vec2Uniform {
  value: Float32Array;
}
export interface Vec3Uniform {
  value: Float32Array;
}

export interface MainUniforms {
  uResolution: Vec2Uniform;
  uTime: ScalarUniform;
  uSpeed: ScalarUniform;
  uScale: ScalarUniform;
  uRotation: ScalarUniform;
  uRotationSpeed: ScalarUniform;
  uLayers: ScalarUniform;
  uWaveAmplitude: ScalarUniform;
  uWaveFrequency: ScalarUniform;
  uWaveSpeed: ScalarUniform;
  uLayerSpeed: ScalarUniform;
  uTwist: ScalarUniform;
  uTwistFrequency: ScalarUniform;
  uTwistSpeed: ScalarUniform;
  uLineFrequency: ScalarUniform;
  uLineSpacing: ScalarUniform;
  uLineSharpness: ScalarUniform;
  uGlowFalloff: ScalarUniform;
  uGlowIntensity: ScalarUniform;
  uBrightness: ScalarUniform;
  uBlueBoost: ScalarUniform;
  uVignette: ScalarUniform;
  uGrain: ScalarUniform;
  uLightMode: ScalarUniform;
  uLineColor: Vec3Uniform;
  uGlowColor: Vec3Uniform;
}

export interface GhostFibersProps {
  lineColor?: string;
  glowColor?: string;
  speed?: number;
  scale?: number;
  rotation?: number;
  rotationSpeed?: number;
  layers?: number;
  waveAmplitude?: number;
  waveFrequency?: number;
  waveSpeed?: number;
  layerSpeed?: number;
  twist?: number;
  twistFrequency?: number;
  twistSpeed?: number;
  lineFrequency?: number;
  lineSpacing?: number;
  lineSharpness?: number;
  glowFalloff?: number;
  glowIntensity?: number;
  brightness?: number;
  blueBoost?: number;
  vignette?: number;
  grain?: number;
  lightMode?: boolean;
  dpr?: number;
  fps?: number;
  paused?: boolean;
  className?: string;
}

export interface RenderContext {
  uniforms: MainUniforms;
  render: () => void;
  setPaused: (value: boolean) => void;
  setFps: (value: number) => void;
}
