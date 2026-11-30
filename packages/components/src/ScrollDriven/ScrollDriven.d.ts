export interface ScrollDrivenProps {
  frameCount: number;
  dashboard: string;
  getFrameFile: (index: number) => Promise<string>;
}
