export type PlatformType = 'youtube' | 'tiktok' | 'instagram' | 'twitter' | 'pinterest' | 'direct' | 'unknown';

export interface MediaFormat {
  id: string;
  quality: string;
  resolution: string;
  ext: string;
  size: string;
  fps?: number;
  codec?: string;
  hasAudio?: boolean;
}

export interface MediaInfo {
  id: string;
  url: string;
  platform: PlatformType;
  title: string;
  duration?: string;
  author: string;
  authorAvatar?: string;
  thumbnail: string;
  views?: string;
  uploadDate?: string;
  formats: {
    video: MediaFormat[];
    audio: MediaFormat[];
    image: MediaFormat[];
  };
}

export interface ActiveDownload {
  id: string;
  title: string;
  thumbnail: string;
  platform: PlatformType;
  format: string;
  quality: string;
  progress: number; // 0 to 100
  speed: string;
  eta: string;
  status: 'downloading' | 'paused' | 'completed' | 'error';
  size: string;
  filePath?: string;
}

export interface HistoryItem {
  id: string;
  title: string;
  platform: PlatformType;
  thumbnail: string;
  format: string;
  quality: string;
  size: string;
  downloadDate: string;
  type: 'video' | 'audio' | 'image';
}

export interface Settings {
  defaultFolder: string;
  defaultVideoQuality: string;
  defaultAudioFormat: string;
  watermarkRemoval: boolean;
  autoCopyClipboard: boolean;
  notifications: boolean;
  theme: 'dark' | 'neon';
}
