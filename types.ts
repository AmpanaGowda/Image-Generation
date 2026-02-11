
export enum AppTab {
  VISION = 'vision',
  MOTION = 'motion'
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}

export interface GeneratedVideo {
  url: string;
  prompt: string;
  timestamp: number;
  thumbnail?: string;
}

export interface GenerationState {
  loading: boolean;
  error: string | null;
  statusMessage: string;
}
