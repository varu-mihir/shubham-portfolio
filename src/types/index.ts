export interface Project {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  /** Local fallback video path, e.g. /videos/my-project.mp4 (used if no youtubeId, or if the viewer taps "play local backup") */
  video: string;
  /** Local thumbnail/poster path, e.g. /thumbnails/my-project.jpg — always served locally, never from a third-party host */
  thumbnail: string;
  /** Unlisted YouTube video ID (the part after v= or youtu.be/). Leave empty to always use the local video file instead. */
  youtubeId?: string;
  software: string[];
  techniques: string[];
  overview: string;
  challenges: string;
  duration: string;
  resolution: string;
  role: string;
  year: string;
}

export type CategorySlug = '3d' | 'ultimo' | 'editing' | 'shortfilm' | 'vfx';

export interface Category {
  slug: CategorySlug;
  label: string;
  color: string;
  glowColor: string;
  count: number;
}
