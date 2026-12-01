import { StorageQuotaError } from '../storage/IndexedDBStorage';
import type { BackupPayload, BackupPhotoEntry, ImportReport, MemoryPhoto } from '../types/memory';
import { PhotoLibrary } from './PhotoLibrary';

const SUPPORTED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const SUPPORTED_EXTENSIONS = /\.(jpe?g|png|webp)$/i;
const THUMB_SIZE = 240;

export interface ImportProgress {
  completed: number;
  total: number;
  currentFile: string;
}

function isSupportedImageFile(file: File): boolean {
  if (file.type && SUPPORTED_MIME_TYPES.has(file.type.toLowerCase())) {
    return true;
  }
  return SUPPORTED_EXTENSIONS.test(file.name);
}

function normalizeMimeType(file: File): string {
  if (file.type && SUPPORTED_MIME_TYPES.has(file.type.toLowerCase())) {
    return file.type.toLowerCase();
  }
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

function yieldToMainThread(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function decodeImageDimensionsAndThumb(
  blob: Blob,
  mimeType: string
): Promise<{ width: number; height: number; thumbnailBlob: Blob }> {
  let bitmap: ImageBitmap | null = null;
  let fallbackImg: HTMLImageElement | null = null;
  let fallbackUrl: string | null = null;

  try {
    if (typeof createImageBitmap === 'function') {
      bitmap = await createImageBitmap(blob);
    }
  } catch {
    bitmap = null;
  }

  let width = 0;
  let height = 0;
  let source: CanvasImageSource;

  if (bitmap) {
    width = bitmap.width;
    height = bitmap.height;
    source = bitmap;
  } else {
    fallbackUrl = URL.createObjectURL(blob);
    fallbackImg = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Unable to decode image'));
      img.src = fallbackUrl!;
    });
    width = fallbackImg.naturalWidth || fallbackImg.width;
    height = fallbackImg.naturalHeight || fallbackImg.height;
    source = fallbackImg;
  }

  if (width <= 0 || height <= 0) {
    if (bitmap) bitmap.close();
    if (fallbackUrl) URL.revokeObjectURL(fallbackUrl);
    throw new Error('Image has invalid dimensions');
  }

  const canvas = document.createElement('canvas');
  canvas.width = THUMB_SIZE;
  canvas.height = THUMB_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    if (bitmap) bitmap.close();
    if (fallbackUrl) URL.revokeObjectURL(fallbackUrl);
    throw new Error('Unable to create thumbnail context');
  }

  // Center-crop square thumbnail while preserving transparency for PNGs
  const minDim = Math.min(width, height);
  const sx = (width - minDim) / 2;
  const sy = (height - minDim) / 2;
  ctx.clearRect(0, 0, THUMB_SIZE, THUMB_SIZE);
  ctx.drawImage(source, sx, sy, minDim, minDim, 0, 0, THUMB_SIZE, THUMB_SIZE);

  if (bitmap) bitmap.close();
  if (fallbackUrl) URL.revokeObjectURL(fallbackUrl);

  const thumbMime = mimeType === 'image/png' ? 'image/png' : 'image/webp';
  const thumbnailBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error('Failed to generate thumbnail'));
      },
      thumbMime,
      0.82
    );
  });

  return { width, height, thumbnailBlob };
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read blob'));
    reader.readAsDataURL(blob);
  });
}

async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return res.blob();
}

export class PhotoImporter {
  constructor(private readonly library: PhotoLibrary) {}

  async importFiles(
    fileList: FileList | File[],
    onProgress?: (progress: ImportProgress) => void
  ): Promise<ImportReport> {
    const files = Array.from(fileList);
    const report: ImportReport = {
      added: [],
      rejected: [],
      quotaError: false
    };

    const validFiles: File[] = [];
    for (const file of files) {
      if (!isSupportedImageFile(file)) {
        report.rejected.push({
          fileName: file.name,
          reason: 'Unsupported format (use JPG, PNG, or WEBP)'
        });
      } else if (file.size === 0) {
        report.rejected.push({
          fileName: file.name,
          reason: 'Empty file'
        });
      } else {
        validFiles.push(file);
      }
    }

    const total = validFiles.length;
    const processedPhotos: MemoryPhoto[] = [];

    for (let i = 0; i < validFiles.length; i++) {
      const file = validFiles[i];
      onProgress?.({
        completed: i,
        total,
        currentFile: file.name
      });

      await yieldToMainThread();

      try {
        const mimeType = normalizeMimeType(file);
        const { width, height, thumbnailBlob } = await decodeImageDimensionsAndThumb(file, mimeType);
        const photo: MemoryPhoto = {
          id: crypto.randomUUID(),
          imageBlob: file,
          thumbnailBlob,
          fileName: file.name,
          dateAdded: Date.now() + i,
          note: '',
          metadata: {
            width,
            height,
            size: file.size,
            type: mimeType,
            lastModified: file.lastModified
          }
        };
        processedPhotos.push(photo);
      } catch {
        report.rejected.push({
          fileName: file.name,
          reason: 'Could not decode image file'
        });
      }
    }

    if (processedPhotos.length > 0) {
      try {
        await this.library.addPhotos(processedPhotos);
        report.added = processedPhotos;
      } catch (error) {
        if (error instanceof StorageQuotaError) {
          report.quotaError = true;
          // Try adding one by one until quota is reached so partial import succeeds if possible.
          for (const photo of processedPhotos) {
            try {
              await this.library.addPhotos([photo]);
              report.added.push(photo);
            } catch (singleErr) {
              if (singleErr instanceof StorageQuotaError) {
                report.rejected.push({
                  fileName: photo.fileName,
                  reason: 'Browser storage quota exceeded'
                });
                break;
              }
            }
          }
        } else {
          throw error;
        }
      }
    }

    onProgress?.({
      completed: total,
      total,
      currentFile: ''
    });

    return report;
  }

  async exportBackup(): Promise<Blob> {
    const photos = this.library.getAllPhotos();
    const entries: BackupPhotoEntry[] = [];

    for (const photo of photos) {
      await yieldToMainThread();
      const [imageDataUrl, thumbnailDataUrl] = await Promise.all([
        blobToDataUrl(photo.imageBlob),
        blobToDataUrl(photo.thumbnailBlob)
      ]);
      entries.push({
        id: photo.id,
        fileName: photo.fileName,
        dateAdded: photo.dateAdded,
        note: photo.note,
        metadata: photo.metadata,
        imageDataUrl,
        thumbnailDataUrl
      });
    }

    const payload: BackupPayload = {
      version: 1,
      exportedAt: Date.now(),
      app: 'memory-cube-gallery',
      photos: entries
    };

    return new Blob([JSON.stringify(payload)], { type: 'application/json' });
  }

  async importBackup(file: File): Promise<{ restored: number; skipped: number; quotaError: boolean }> {
    const text = await file.text();
    const parsed = JSON.parse(text) as Partial<BackupPayload>;
    if (
      !parsed ||
      parsed.app !== 'memory-cube-gallery' ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.photos)
    ) {
      throw new Error('Invalid Memory Cube backup file');
    }

    const toAdd: MemoryPhoto[] = [];
    let skipped = 0;

    for (const entry of parsed.photos) {
      await yieldToMainThread();
      if (!entry?.id || !entry?.imageDataUrl || !entry?.fileName) {
        skipped++;
        continue;
      }
      if (this.library.getPhoto(entry.id)) {
        skipped++;
        continue;
      }

      try {
        const imageBlob = await dataUrlToBlob(entry.imageDataUrl);
        const thumbnailBlob = entry.thumbnailDataUrl
          ? await dataUrlToBlob(entry.thumbnailDataUrl)
          : (await decodeImageDimensionsAndThumb(imageBlob, entry.metadata?.type || 'image/jpeg'))
              .thumbnailBlob;

        toAdd.push({
          id: entry.id,
          imageBlob,
          thumbnailBlob,
          fileName: entry.fileName,
          dateAdded: entry.dateAdded || Date.now(),
          note: typeof entry.note === 'string' ? entry.note : '',
          metadata: entry.metadata || {
            width: 0,
            height: 0,
            size: imageBlob.size,
            type: imageBlob.type || 'image/jpeg'
          }
        });
      } catch {
        skipped++;
      }
    }

    let restored = 0;
    let quotaError = false;
    if (toAdd.length > 0) {
      try {
        await this.library.addPhotos(toAdd);
        restored = toAdd.length;
      } catch (err) {
        if (err instanceof StorageQuotaError) {
          quotaError = true;
        } else {
          throw err;
        }
      }
    }

    return { restored, skipped, quotaError };
  }
}
