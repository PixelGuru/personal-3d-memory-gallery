import Dexie, { type Table } from 'dexie';
import type {
  AppFlagState,
  AppPreferences,
  CubeArrangementState,
  MemoryPhoto,
  StorageStats
} from '../types/memory';

const PREFS_STORAGE_KEY = 'memoryGallery:prefs:v1';

class MemoryGalleryDatabase extends Dexie {
  photos!: Table<MemoryPhoto, string>;
  appState!: Table<CubeArrangementState | AppFlagState, string>;

  constructor() {
    super('MemoryGalleryDB');
    this.version(1).stores({
      photos: '&id, dateAdded, fileName',
      appState: '&key'
    });
  }
}

export class StorageQuotaError extends Error {
  constructor(message = 'Browser storage is full. Please free space or delete older photos.') {
    super(message);
    this.name = 'StorageQuotaError';
  }
}

function isQuotaError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const err = error as { name?: string; message?: string; inner?: { name?: string } };
  return (
    err.name === 'QuotaExceededError' ||
    err.inner?.name === 'QuotaExceededError' ||
    (typeof err.message === 'string' && err.message.toLowerCase().includes('quota'))
  );
}

export class IndexedDBStorage {
  private readonly db = new MemoryGalleryDatabase();

  async init(): Promise<void> {
    await this.db.open();
  }

  async getAllPhotos(): Promise<MemoryPhoto[]> {
    return this.db.photos.orderBy('dateAdded').toArray();
  }

  async addPhotos(photos: MemoryPhoto[]): Promise<void> {
    if (photos.length === 0) return;
    try {
      await this.db.photos.bulkPut(photos);
    } catch (error) {
      if (isQuotaError(error)) {
        throw new StorageQuotaError();
      }
      throw error;
    }
  }

  async addPhoto(photo: MemoryPhoto): Promise<void> {
    try {
      await this.db.photos.put(photo);
    } catch (error) {
      if (isQuotaError(error)) {
        throw new StorageQuotaError();
      }
      throw error;
    }
  }

  async updateNote(photoId: string, note: string): Promise<void> {
    try {
      await this.db.photos.update(photoId, { note });
    } catch (error) {
      if (isQuotaError(error)) {
        throw new StorageQuotaError();
      }
      throw error;
    }
  }

  async deletePhoto(photoId: string): Promise<void> {
    await this.db.photos.delete(photoId);
  }

  async deletePhotos(photoIds: string[]): Promise<void> {
    if (photoIds.length === 0) return;
    await this.db.photos.bulkDelete(photoIds);
  }

  async clearAllPhotos(): Promise<void> {
    await this.db.photos.clear();
  }

  async getCubeArrangement(): Promise<string[] | null> {
    const record = await this.db.appState.get('cubeArrangement');
    if (record && 'tilePhotoIds' in record && Array.isArray(record.tilePhotoIds)) {
      return record.tilePhotoIds;
    }
    return null;
  }

  async saveCubeArrangement(tilePhotoIds: string[]): Promise<void> {
    try {
      const state: CubeArrangementState = {
        key: 'cubeArrangement',
        tilePhotoIds,
        updatedAt: Date.now()
      };
      await this.db.appState.put(state);
    } catch (error) {
      if (isQuotaError(error)) {
        throw new StorageQuotaError();
      }
      throw error;
    }
  }

  async getFlag(key: string): Promise<boolean> {
    const record = await this.db.appState.get(key);
    return Boolean(record && 'value' in record && record.value);
  }

  async setFlag(key: string, value: boolean): Promise<void> {
    const state: AppFlagState = { key, value };
    await this.db.appState.put(state);
  }

  async getStorageStats(photos: MemoryPhoto[]): Promise<StorageStats> {
    const totalBytes = photos.reduce(
      (sum, p) => sum + (p.imageBlob?.size ?? 0) + (p.thumbnailBlob?.size ?? 0),
      0
    );

    let quotaBytes: number | undefined;
    let usageBytes: number | undefined;
    if (navigator.storage && typeof navigator.storage.estimate === 'function') {
      try {
        const estimate = await navigator.storage.estimate();
        quotaBytes = estimate.quota;
        usageBytes = estimate.usage;
      } catch {
        // Ignore storage estimate unavailability.
      }
    }

    return {
      photoCount: photos.length,
      totalBytes,
      quotaBytes,
      usageBytes
    };
  }

  getPreferences(): AppPreferences {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    try {
      const raw = localStorage.getItem(PREFS_STORAGE_KEY);
      if (!raw) {
        return { reducedMotion: Boolean(prefersReduced), ambientAudio: false };
      }
      const parsed = JSON.parse(raw) as Partial<AppPreferences>;
      return {
        reducedMotion:
          typeof parsed.reducedMotion === 'boolean'
            ? parsed.reducedMotion
            : Boolean(prefersReduced),
        ambientAudio: false // Always start ambient audio OFF by default on load.
      };
    } catch {
      return { reducedMotion: Boolean(prefersReduced), ambientAudio: false };
    }
  }

  savePreferences(prefs: AppPreferences): void {
    try {
      localStorage.setItem(
        PREFS_STORAGE_KEY,
        JSON.stringify({
          reducedMotion: prefs.reducedMotion,
          ambientAudio: false
        })
      );
    } catch {
      // Ignore small preference storage errors.
    }
  }
}
