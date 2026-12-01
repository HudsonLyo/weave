export type GalleryItem = {
  image: string;
  text?: string;
  description?: string;
  alt?: string;
};

export type CircularGallerySettings = {
  items: GalleryItem[];
  bend: number;
  textColor: string;
  borderRadius: number;
  scrollSpeed: number;
  scrollEase: number;
  itemSize: number;
  itemAspect: number;
  gap: number;
  wave: number;
  fadeEdges: number;
  shadow: number;
  grayscale: boolean;
  showTitles: boolean;
  snap: boolean;
  autoScroll: number;
  openOnClick: boolean;
  intro: boolean;
  onItemClick?: ((item: GalleryItem, index: number) => void) | undefined;
  onActiveChange?: ((index: number) => void) | undefined;
  dpr?: number | undefined;
};

export type TextureEntry = {
  texture: WebGLTexture | null;
  aspect: number;
  ready: number;
  loaded: boolean;
};

export type CircularGalleryPoint = { x: number; y: number };

export type Frame = { width: number; height: number; y: number; titleSpace: number };

export type Card = {
  slot: number;
  index: number;
  item: GalleryItem;
  entry: TextureEntry;
  x: number;
  y: number;
  angle: number;
  w: number;
  h: number;
  radius: number;
  alpha: number;
  dim: number;
  gray: number;
  focus: number;
  labelAlpha: number;
  labelSize: number;
  frame: Frame;
};

export type Metrics = {
  w: number;
  h: number;
  spacing: number;
  openH: number;
  openY: number;
  titleSpace: number;
};

export type Drag = {
  id: number;
  x0: number;
  y0: number;
  start: number;
  moved: boolean;
  samples: { x: number; t: number }[];
  p: Point;
};

export type GalleryState = {
  scroll: number;
  target: number;
  velocity: number;
  open: number;
  openTarget: number;
  intro: number;
  waveTime: number;
  ring: number;
  keyboard: boolean;
  hovered: number | null;
  hover: Map<number, number>;
  focus: Map<number, number>;
  drag: Drag | null;
  lastInput: number;
  active: number;
  spacing: number;
};

export type LabelSlot = { el: HTMLSpanElement; slot: number | null; font: string; text: string };

export type Engine = {
  wake: () => void;
  open: (index: number) => void;
  focus: (index: number) => void;
  close: () => void;
};

export type CircularGalleryProgram = {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
};

export interface CircularGalleryProps {
  items?: GalleryItem[];
  bend?: number;
  textColor?: string;
  borderRadius?: number;
  font?: string;
  fontUrl?: string;
  scrollSpeed?: number;
  scrollEase?: number;
  itemSize?: number;
  itemAspect?: number;
  gap?: number;
  wave?: number;
  fadeEdges?: number;
  shadow?: number;
  grayscale?: boolean;
  showTitles?: boolean;
  snap?: boolean;
  autoScroll?: number;
  openOnClick?: boolean;
  intro?: boolean;
  onItemClick?: ((item: GalleryItem, index: number) => void) | undefined;
  onActiveChange?: ((index: number) => void) | undefined;
  dpr?: number | undefined;
  className?: string;
}
