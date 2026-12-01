export type AppMode = 'CUBE' | 'EXPLODING' | 'GALLERY' | 'RESETTING';

export interface PhotoMetadata {
  width: number;
  height: number;
  size: number;
  type: string;
  lastModified?: number;
  isStarter?: boolean;
}

export interface MemoryPhoto {
  id: string;
  imageBlob: Blob;
  thumbnailBlob: Blob;
  fileName: string;
  dateAdded: number;
  note: string;
  metadata: PhotoMetadata;
}

export interface CubeArrangementState {
  key: 'cubeArrangement';
  tilePhotoIds: string[];
  updatedAt: number;
}

export interface AppFlagState {
  key: string;
  value: boolean;
}

export interface AppPreferences {
  reducedMotion: boolean;
  ambientAudio: boolean;
}

export interface StorageStats {
  photoCount: number;
  totalBytes: number;
  quotaBytes?: number;
  usageBytes?: number;
}

export interface BackupPhotoEntry {
  id: string;
  fileName: string;
  dateAdded: number;
  note: string;
  metadata: PhotoMetadata;
  imageDataUrl: string;
  thumbnailDataUrl: string;
}

export interface BackupPayload {
  version: 1;
  exportedAt: number;
  app: 'memory-cube-gallery';
  photos: BackupPhotoEntry[];
}

export interface ImportReport {
  added: MemoryPhoto[];
  rejected: Array<{ fileName: string; reason: string }>;
  quotaError: boolean;
}
