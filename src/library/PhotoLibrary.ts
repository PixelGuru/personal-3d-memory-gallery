import {
  fetchPhotosByTag,
  getCloudinaryPhotoUrl,
  type CloudinaryPhotoItem
} from '../data/cloudinaryPhotos';
import type { MemoryPhoto, StorageStats } from '../types/memory';

export const TOTAL_CUBE_TILES = 54;
const FETCH_CONCURRENCY = 8;
const CLOUDINARY_MAX_WIDTH = 640;

export type LibraryListener = () => void;

export function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function arraysEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

/**
 * Assigns 54 tile slots across the 6 faces (9 tiles per face) using available photos.
 * Prioritizes unique photos first, fills remaining slots evenly, and reduces adjacent
 * duplicates on each 3x3 face when photos repeat.
 */
export function buildShuffledCubeArrangement(
  photoIds: string[],
  previousArrangement?: string[] | null
): string[] {
  if (photoIds.length === 0) {
    return [];
  }

  if (photoIds.length === 1) {
    return Array.from({ length: TOTAL_CUBE_TILES }, () => photoIds[0]);
  }

  const buildCandidate = (): string[] => {
    let slots: string[] = [];
    if (photoIds.length >= TOTAL_CUBE_TILES) {
      slots = fisherYatesShuffle(photoIds).slice(0, TOTAL_CUBE_TILES);
    } else {
      const basePool = fisherYatesShuffle(photoIds);
      while (slots.length < TOTAL_CUBE_TILES) {
        const chunk = fisherYatesShuffle(basePool);
        for (const id of chunk) {
          if (slots.length >= TOTAL_CUBE_TILES) break;
          slots.push(id);
        }
      }
      slots = fisherYatesShuffle(slots);
    }

    for (let face = 0; face < 6; face++) {
      const base = face * 9;
      for (let cell = 0; cell < 9; cell++) {
        const idx = base + cell;
        const row = Math.floor(cell / 3);
        const col = cell % 3;
        const leftNeighbor = col > 0 ? slots[idx - 1] : null;
        const topNeighbor = row > 0 ? slots[idx - 3] : null;

        if (slots[idx] === leftNeighbor || slots[idx] === topNeighbor) {
          for (let attempt = 0; attempt < 18; attempt++) {
            const swapIdx = Math.floor(Math.random() * TOTAL_CUBE_TILES);
            const candidate = slots[swapIdx];
            if (candidate !== leftNeighbor && candidate !== topNeighbor && candidate !== slots[idx]) {
              slots[swapIdx] = slots[idx];
              slots[idx] = candidate;
              break;
            }
          }
        }
      }
    }

    return slots;
  };

  let result = buildCandidate();
  if (previousArrangement && previousArrangement.length === TOTAL_CUBE_TILES) {
    let tries = 0;
    while (arraysEqual(result, previousArrangement) && tries < 8) {
      result = buildCandidate();
      tries++;
    }
    if (arraysEqual(result, previousArrangement)) {
      const shifted = result.slice(1);
      shifted.push(result[0]);
      result = shifted;
    }
  }

  return result;
}

async function fetchCloudinaryMemoryPhoto(
  item: CloudinaryPhotoItem,
  index: number,
  url: string
): Promise<MemoryPhoto | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`[PhotoLibrary] [${index}] HTTP ${res.status} for:`, url);
      return null;
    }

    const blob = await res.blob();
    if (blob.size === 0) {
      console.warn(`[PhotoLibrary] [${index}] Empty blob for:`, url);
      return null;
    }

    const mimeType = blob.type || 'image/jpeg';
    const fileName = item.publicId.split('/').pop() || item.id;

    return {
      id: item.id || item.publicId,
      imageBlob: blob,
      thumbnailBlob: blob,
      fileName,
      dateAdded: Date.now() + index,
      note: item.note ?? '',
      metadata: {
        width: 0,
        height: 0,
        size: blob.size,
        type: mimeType
      }
    };
  } catch (err) {
    console.error(`[PhotoLibrary] [${index}] Fetch failed for ${url}:`, err);
    return null;
  }
}

async function runWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T, index: number) => Promise<R>
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let nextIndex = 0;

  const runners = Array.from(
    { length: Math.min(concurrency, items.length) },
    async () => {
      while (true) {
        const currentIndex = nextIndex++;
        if (currentIndex >= items.length) break;
        results[currentIndex] = await worker(items[currentIndex], currentIndex);
      }
    }
  );

  await Promise.all(runners);
  return results;
}

export class PhotoLibrary {
  private photos = new Map<string, MemoryPhoto>();
  private orderedIds: string[] = [];
  private photoUrls = new Map<string, string>();
  private cubeArrangement: string[] = [];
  private listeners = new Set<LibraryListener>();
  private onDisposeIdsCallback?: (ids: string[]) => void;

  constructor(_storage?: unknown, private readonly tag?: string) {
    void _storage;
  }

  setTextureDisposeHandler(handler: (ids: string[]) => void): void {
    this.onDisposeIdsCallback = handler;
  }

  subscribe(listener: LibraryListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }

  async init(): Promise<void> {
    const startTime = performance.now();
    this.photos.clear();
    this.orderedIds = [];
    this.photoUrls.clear();

    try {
      const items = await fetchPhotosByTag(this.tag);
      const urlByIndex = items.map((item) =>
        getCloudinaryPhotoUrl(item.publicId, CLOUDINARY_MAX_WIDTH)
      );

      const loadedPhotos = await runWithConcurrency(
        items,
        FETCH_CONCURRENCY,
        async (item, index) => fetchCloudinaryMemoryPhoto(item, index, urlByIndex[index])
      );

      for (let i = 0; i < items.length; i++) {
        const photo = loadedPhotos[i];
        if (photo) {
          this.photos.set(photo.id, photo);
          this.orderedIds.push(photo.id);
          this.photoUrls.set(photo.id, urlByIndex[i]);
        }
      }
    } catch (err) {
      console.error('[PhotoLibrary] Failed to load photos from Cloudinary tag:', err);
    }

    this.cubeArrangement = buildShuffledCubeArrangement(this.orderedIds);
    const elapsedSec = ((performance.now() - startTime) / 1000).toFixed(2);
    console.log(`[PhotoLibrary] init() completed in ${elapsedSec}s:`, {
      loadedCount: this.photos.size,
      arrangementLength: this.cubeArrangement.length
    });
  }

  getAllPhotos(): MemoryPhoto[] {
    const list: MemoryPhoto[] = [];
    for (let i = this.orderedIds.length - 1; i >= 0; i--) {
      const photo = this.photos.get(this.orderedIds[i]);
      if (photo) list.push(photo);
    }
    return list;
  }

  getPhotoCount(): number {
    return this.photos.size;
  }

  getPhoto(id: string): MemoryPhoto | undefined {
    return this.photos.get(id);
  }

  getCubeArrangement(): string[] {
    return this.cubeArrangement.slice();
  }

  getThumbnailUrl(photoId: string): string | null {
    return this.photoUrls.get(photoId) ?? null;
  }

  createFullPreviewUrl(photoId: string): string | null {
    return this.photoUrls.get(photoId) ?? null;
  }

  async addPhotos(newPhotos: MemoryPhoto[]): Promise<{ replacedStarters: string[] }> {
    if (newPhotos.length === 0) return { replacedStarters: [] };

    for (const photo of newPhotos) {
      this.photos.set(photo.id, photo);
      this.orderedIds.push(photo.id);
      if (photo.imageBlob) {
        this.photoUrls.set(photo.id, URL.createObjectURL(photo.imageBlob));
      }
    }

    this.cubeArrangement = buildShuffledCubeArrangement(this.orderedIds, this.cubeArrangement);
    this.emit();
    return { replacedStarters: [] };
  }

  async updateNote(photoId: string, note: string): Promise<void> {
    const photo = this.photos.get(photoId);
    if (!photo) return;
    photo.note = note;
    this.emit();
  }

  async deletePhotos(photoIds: string[]): Promise<void> {
    if (photoIds.length === 0) return;
    this.removeLocalRecords(photoIds);
    this.cubeArrangement = buildShuffledCubeArrangement(this.orderedIds, this.cubeArrangement);
    this.emit();
  }

  async deleteAllPhotos(): Promise<void> {
    const allIds = this.orderedIds.slice();
    this.removeLocalRecords(allIds);
    this.cubeArrangement = [];
    this.emit();
  }

  async reshuffleCubeArrangement(): Promise<string[]> {
    this.cubeArrangement = buildShuffledCubeArrangement(this.orderedIds, this.cubeArrangement);
    return this.cubeArrangement.slice();
  }

  async getStorageStats(): Promise<StorageStats> {
    let totalBytes = 0;
    for (const photo of this.photos.values()) {
      totalBytes += photo.metadata.size || photo.imageBlob.size || 0;
    }
    return {
      photoCount: this.photos.size,
      totalBytes,
      quotaBytes: undefined,
    };
  }

  private removeLocalRecords(ids: string[]): void {
    const idSet = new Set(ids);
    for (const id of ids) {
      this.photos.delete(id);
      const url = this.photoUrls.get(id);
      if (url && url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
      this.photoUrls.delete(id);
    }
    this.orderedIds = this.orderedIds.filter((id) => !idSet.has(id));
    if (this.onDisposeIdsCallback && ids.length > 0) {
      this.onDisposeIdsCallback(ids);
    }
  }
}