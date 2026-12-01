import { IndexedDBStorage } from '../storage/IndexedDBStorage';
import type { MemoryPhoto, StorageStats } from '../types/memory';
import { generateStarterMemories } from './StarterMemories';

export const TOTAL_CUBE_TILES = 54;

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
      // Distribute unique photos evenly so each appears almost the same number of times.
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

    // Light adjacency de-clumping within each 3x3 face (indices face*9 .. face*9+8).
    for (let face = 0; face < 6; face++) {
      const base = face * 9;
      for (let cell = 0; cell < 9; cell++) {
        const idx = base + cell;
        const row = Math.floor(cell / 3);
        const col = cell % 3;
        const leftNeighbor = col > 0 ? slots[idx - 1] : null;
        const topNeighbor = row > 0 ? slots[idx - 3] : null;

        if (slots[idx] === leftNeighbor || slots[idx] === topNeighbor) {
          // Find a swap target elsewhere in the cube that doesn't match its neighbors.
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
      // Deterministic rotation fallback if random attempts collided.
      const shifted = result.slice(1);
      shifted.push(result[0]);
      result = shifted;
    }
  }

  return result;
}

export class PhotoLibrary {
  private photos = new Map<string, MemoryPhoto>();
  private orderedIds: string[] = [];
  private thumbnailUrls = new Map<string, string>();
  private cubeArrangement: string[] = [];
  private listeners = new Set<LibraryListener>();
  private onDisposeIdsCallback?: (ids: string[]) => void;

  constructor(private readonly storage: IndexedDBStorage) {}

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
    await this.storage.init();
    let stored = await this.storage.getAllPhotos();

    const hasSeeded = await this.storage.getFlag('hasSeededStarterMemories');
    if (stored.length === 0 && !hasSeeded) {
      const starters = await generateStarterMemories();
      await this.storage.addPhotos(starters);
      await this.storage.setFlag('hasSeededStarterMemories', true);
      stored = starters;
    }

    this.photos.clear();
    this.orderedIds = [];
    for (const photo of stored) {
      this.photos.set(photo.id, photo);
      this.orderedIds.push(photo.id);
    }

    const savedArrangement = await this.storage.getCubeArrangement();
    if (savedArrangement && this.isArrangementValid(savedArrangement)) {
      this.cubeArrangement = savedArrangement;
    } else {
      this.cubeArrangement = buildShuffledCubeArrangement(this.orderedIds);
      if (this.cubeArrangement.length > 0) {
        await this.storage.saveCubeArrangement(this.cubeArrangement);
      }
    }
  }

  private isArrangementValid(arrangement: string[]): boolean {
    if (this.orderedIds.length === 0) return arrangement.length === 0;
    if (arrangement.length !== TOTAL_CUBE_TILES) return false;
    return arrangement.every((id) => this.photos.has(id));
  }

  getAllPhotos(): MemoryPhoto[] {
    // Return newest first for library display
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
    const existing = this.thumbnailUrls.get(photoId);
    if (existing) return existing;
    const photo = this.photos.get(photoId);
    if (!photo) return null;
    const url = URL.createObjectURL(photo.thumbnailBlob);
    this.thumbnailUrls.set(photoId, url);
    return url;
  }

  createFullPreviewUrl(photoId: string): string | null {
    const photo = this.photos.get(photoId);
    if (!photo) return null;
    return URL.createObjectURL(photo.imageBlob);
  }

  async addPhotos(newPhotos: MemoryPhoto[]): Promise<{ replacedStarters: string[] }> {
    if (newPhotos.length === 0) return { replacedStarters: [] };

    // If the library currently only holds untouched starter memories (no user notes),
    // retire them cleanly so the user's own photographs take center stage.
    const untouchedStarters = this.getAllPhotos().filter(
      (p) => p.metadata.isStarter && p.note.trim().length === 0
    );
    const hasOnlyUntouchedStarters =
      untouchedStarters.length > 0 && untouchedStarters.length === this.photos.size;

    const replacedStarters: string[] = [];
    if (hasOnlyUntouchedStarters) {
      for (const starter of untouchedStarters) {
        replacedStarters.push(starter.id);
      }
      await this.storage.deletePhotos(replacedStarters);
      this.removeLocalRecords(replacedStarters);
    }

    await this.storage.addPhotos(newPhotos);
    for (const photo of newPhotos) {
      this.photos.set(photo.id, photo);
      this.orderedIds.push(photo.id);
    }

    // Refresh cube arrangement so new photos are immediately part of the collection/cube.
    this.cubeArrangement = buildShuffledCubeArrangement(this.orderedIds, this.cubeArrangement);
    await this.storage.saveCubeArrangement(this.cubeArrangement);

    this.emit();
    return { replacedStarters };
  }

  async updateNote(photoId: string, note: string): Promise<void> {
    const photo = this.photos.get(photoId);
    if (!photo) return;
    photo.note = note;
    await this.storage.updateNote(photoId, note);
    this.emit();
  }

  async deletePhotos(photoIds: string[]): Promise<void> {
    if (photoIds.length === 0) return;
    await this.storage.deletePhotos(photoIds);
    this.removeLocalRecords(photoIds);

    this.cubeArrangement = buildShuffledCubeArrangement(this.orderedIds, this.cubeArrangement);
    await this.storage.saveCubeArrangement(this.cubeArrangement);
    this.emit();
  }

  async deleteAllPhotos(): Promise<void> {
    const allIds = this.orderedIds.slice();
    await this.storage.clearAllPhotos();
    await this.storage.setFlag('hasSeededStarterMemories', true);
    this.removeLocalRecords(allIds);
    this.cubeArrangement = [];
    await this.storage.saveCubeArrangement([]);
    this.emit();
  }

  async reshuffleCubeArrangement(): Promise<string[]> {
    this.cubeArrangement = buildShuffledCubeArrangement(this.orderedIds, this.cubeArrangement);
    await this.storage.saveCubeArrangement(this.cubeArrangement);
    return this.cubeArrangement.slice();
  }

  async getStorageStats(): Promise<StorageStats> {
    return this.storage.getStorageStats(this.getAllPhotos());
  }

  private removeLocalRecords(ids: string[]): void {
    const idSet = new Set(ids);
    for (const id of ids) {
      this.photos.delete(id);
      const url = this.thumbnailUrls.get(id);
      if (url) {
        URL.revokeObjectURL(url);
        this.thumbnailUrls.delete(id);
      }
    }
    this.orderedIds = this.orderedIds.filter((id) => !idSet.has(id));
    if (this.onDisposeIdsCallback && ids.length > 0) {
      this.onDisposeIdsCallback(ids);
    }
  }
}
