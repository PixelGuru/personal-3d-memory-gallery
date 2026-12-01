import * as THREE from 'three';
import type { MemoryPhoto } from '../types/memory';

const MAX_TEXTURE_DIM = 768;
const TILE_SIZE = 0.88;
const TILE_RADIUS = 0.065;
const TILE_DEPTH = 0.026;

export interface CachedTextureEntry {
  texture: THREE.Texture;
  aspect: number;
  hasAlpha: boolean;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createPhotoFaceGeometry(width: number, height: number, radius: number): {
  geometry: THREE.ShapeGeometry;
  baseUvs: Float32Array;
} {
  const shape = createRoundedRectShape(width, height, radius);
  const geometry = new THREE.ShapeGeometry(shape, 6);
  const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
  const uvArray = new Float32Array(posAttr.count * 2);

  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    uvArray[i * 2] = (px + width / 2) / width;
    uvArray[i * 2 + 1] = (py + height / 2) / height;
  }

  geometry.setAttribute('uv', new THREE.BufferAttribute(uvArray, 2));
  return { geometry, baseUvs: uvArray.slice() };
}

function createFrameChassisGeometry(width: number, height: number, radius: number): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: TILE_DEPTH,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.005,
    bevelThickness: 0.005
  });
  // Center chassis along Z so front and back faces sit symmetrically
  geometry.translate(0, 0, -TILE_DEPTH / 2);
  return geometry;
}

function createEmptySlotTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#14151a');
  grad.addColorStop(0.5, '#0b0c10');
  grad.addColorStop(1, '#171920');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, 236, 236);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class TextureCache {
  private readonly cache = new Map<string, CachedTextureEntry>();
  private readonly inflight = new Map<string, Promise<CachedTextureEntry>>();
  private readonly emptyTexture: THREE.CanvasTexture;
  private readonly maxAnisotropy: number;

  constructor(renderer: THREE.WebGLRenderer) {
    this.maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    this.emptyTexture = createEmptySlotTexture();
  }

  getEmptyTexture(): THREE.CanvasTexture {
    return this.emptyTexture;
  }

  async getTexture(photo: MemoryPhoto): Promise<CachedTextureEntry> {
    const existing = this.cache.get(photo.id);
    if (existing) return existing;

    const pending = this.inflight.get(photo.id);
    if (pending) return pending;

    const promise = this.loadTexture(photo).finally(() => {
      this.inflight.delete(photo.id);
    });
    this.inflight.set(photo.id, promise);
    return promise;
  }

  private async loadTexture(photo: MemoryPhoto): Promise<CachedTextureEntry> {
    let bitmap: ImageBitmap | null = null;
    let img: HTMLImageElement | null = null;
    let url: string | null = null;

    try {
      if (typeof createImageBitmap === 'function') {
        bitmap = await createImageBitmap(photo.imageBlob);
      }
    } catch {
      bitmap = null;
    }

    let naturalW = 0;
    let naturalH = 0;
    let source: CanvasImageSource;

    if (bitmap) {
      naturalW = bitmap.width;
      naturalH = bitmap.height;
      source = bitmap;
    } else {
      url = URL.createObjectURL(photo.imageBlob);
      img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Failed to load texture'));
        el.src = url!;
      });
      naturalW = img.naturalWidth || img.width;
      naturalH = img.naturalHeight || img.height;
      source = img;
    }

    const scale = Math.min(1, MAX_TEXTURE_DIM / Math.max(naturalW, naturalH, 1));
    const targetW = Math.max(2, Math.round(naturalW * scale));
    const targetH = Math.max(2, Math.round(naturalH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, targetW, targetH);
      ctx.drawImage(source, 0, 0, targetW, targetH);
    }

    if (bitmap) bitmap.close();
    if (url) URL.revokeObjectURL(url);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = this.maxAnisotropy;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;

    const entry: CachedTextureEntry = {
      texture,
      aspect: naturalW / Math.max(naturalH, 1),
      hasAlpha: photo.metadata.type === 'image/png' || photo.metadata.type === 'image/webp'
    };
    this.cache.set(photo.id, entry);
    return entry;
  }

  disposeByIds(ids: string[]): void {
    for (const id of ids) {
      const entry = this.cache.get(id);
      if (entry) {
        entry.texture.dispose();
        this.cache.delete(id);
      }
    }
  }

  disposeAll(): void {
    for (const entry of this.cache.values()) {
      entry.texture.dispose();
    }
    this.cache.clear();
    this.emptyTexture.dispose();
  }
}

export class SharedTileResources {
  public readonly chassisGeometry: THREE.ExtrudeGeometry;
  public readonly chassisMaterial: THREE.MeshPhysicalMaterial;

  constructor() {
    this.chassisGeometry = createFrameChassisGeometry(
      TILE_SIZE + 0.012,
      TILE_SIZE + 0.012,
      TILE_RADIUS + 0.003
    );
    this.chassisMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1a1e29,
      roughness: 0.36,
      metalness: 0.35,
      clearcoat: 0.5,
      clearcoatRoughness: 0.28
    });
  }

  dispose(): void {
    this.chassisGeometry.dispose();
    this.chassisMaterial.dispose();
  }
}

export class PhotoTile {
  public readonly group = new THREE.Group();
  public readonly contentGroup = new THREE.Group();
  public readonly chassisMesh: THREE.Mesh;
  public readonly photoMesh: THREE.Mesh;
  public readonly backPhotoMesh: THREE.Mesh;
  public readonly photoMaterial: THREE.MeshBasicMaterial;
  public readonly index: number;

  public photoId: string | null = null;
  public cubeLocalPos = new THREE.Vector3();
  public cubeLocalQuat = new THREE.Quaternion();
  public galleryAnchorPos = new THREE.Vector3();
  public galleryAnchorQuat = new THREE.Quaternion();
  public orbitRadius = 5;
  public orbitBaseAngle = 0;
  public orbitBaseY = 0;
  public orbitSpeedFactor = 1;
  public floatPhase = 0;
  public floatSpeed = 0.4;
  public floatAmp = 0.12;

  private readonly photoGeometry: THREE.ShapeGeometry;
  private readonly baseUvs: Float32Array;
  private naturalAspect = 1;
  private galleryAspect = 1;
  private cropProgress = 0;

  constructor(
    index: number,
    shared: SharedTileResources,
    private readonly textureCache: TextureCache
  ) {
    this.index = index;
    this.floatPhase = index * 0.618;
    this.floatSpeed = 0.32 + (index % 7) * 0.045;
    this.floatAmp = 0.08 + (index % 5) * 0.02;

    this.chassisMesh = new THREE.Mesh(shared.chassisGeometry, shared.chassisMaterial);
    this.chassisMesh.userData.tileIndex = index;

    const { geometry, baseUvs } = createPhotoFaceGeometry(TILE_SIZE, TILE_SIZE, TILE_RADIUS);
    this.photoGeometry = geometry;
    this.baseUvs = baseUvs;

    this.photoMaterial = new THREE.MeshBasicMaterial({
      map: this.textureCache.getEmptyTexture(),
      color: 0xffffff,
      transparent: true,
      opacity: 1,
      fog: false
    });

    this.photoMesh = new THREE.Mesh(this.photoGeometry, this.photoMaterial);
    // Sit cleanly above the chassis front bevel
    this.photoMesh.position.z = TILE_DEPTH / 2 + 0.008;
    this.photoMesh.userData.tileIndex = index;

    this.backPhotoMesh = new THREE.Mesh(this.photoGeometry, this.photoMaterial);
    // Sit cleanly behind the chassis back bevel and rotate Y by PI so it is not mirrored
    this.backPhotoMesh.position.z = -(TILE_DEPTH / 2 + 0.008);
    this.backPhotoMesh.rotation.y = Math.PI;
    this.backPhotoMesh.userData.tileIndex = index;

    this.contentGroup.add(this.chassisMesh);
    this.contentGroup.add(this.photoMesh);
    this.contentGroup.add(this.backPhotoMesh);
    this.group.add(this.contentGroup);
  }

  async assignPhoto(photo: MemoryPhoto | null): Promise<void> {
    if (!photo) {
      this.photoId = null;
      this.naturalAspect = 1;
      this.galleryAspect = 1;
      this.photoMaterial.map = this.textureCache.getEmptyTexture();
      this.photoMaterial.needsUpdate = true;
      this.applyAspectAndCrop();
      return;
    }

    const targetId = photo.id;
    this.photoId = targetId;
    const entry = await this.textureCache.getTexture(photo);
    // Guard against stale async completion if photo changed while loading
    if (this.photoId !== targetId) return;

    this.naturalAspect = entry.aspect;
    // Clamp gallery card proportions for aesthetic consistency while preserving orientation
    this.galleryAspect = Math.min(1.36, Math.max(0.74, entry.aspect));
    this.photoMaterial.map = entry.texture;
    this.photoMaterial.needsUpdate = true;
    this.applyAspectAndCrop();
  }

  setCropProgress(t: number): void {
    const clamped = Math.min(1, Math.max(0, t));
    const isEndpoint = clamped === 0 || clamped === 1;
    if (!isEndpoint && Math.abs(clamped - this.cropProgress) < 0.001) return;
    if (clamped === this.cropProgress) return;
    this.cropProgress = clamped;
    this.applyAspectAndCrop();
  }

  private applyAspectAndCrop(): void {
    const currentCardAspect = THREE.MathUtils.lerp(1, this.galleryAspect, this.cropProgress);
    const scaleX = Math.sqrt(currentCardAspect);
    const scaleY = 1 / scaleX;
    this.contentGroup.scale.set(scaleX, scaleY, 1);

    // Compute cover UV mapping for currentCardAspect vs naturalAspect so image never stretches
    const uvAttr = this.photoGeometry.getAttribute('uv') as THREE.BufferAttribute;
    const arr = uvAttr.array as Float32Array;

    let repeatX = 1;
    let repeatY = 1;
    if (this.naturalAspect > currentCardAspect) {
      repeatX = currentCardAspect / this.naturalAspect;
    } else if (this.naturalAspect < currentCardAspect) {
      repeatY = this.naturalAspect / currentCardAspect;
    }

    const offsetX = (1 - repeatX) * 0.5;
    const offsetY = (1 - repeatY) * 0.5;

    for (let i = 0; i < this.baseUvs.length; i += 2) {
      arr[i] = offsetX + this.baseUvs[i] * repeatX;
      arr[i + 1] = offsetY + this.baseUvs[i + 1] * repeatY;
    }
    uvAttr.needsUpdate = true;
  }

  setHighlight(intensity: number): void {
    // MeshBasicMaterial keeps exact texture colors without emissive tint
    void intensity;
  }

  setOpacity(opacity: number): void {
    this.photoMaterial.opacity = opacity;
    this.photoMaterial.depthWrite = opacity > 0.95;
  }

  dispose(): void {
    this.photoGeometry.dispose();
    this.photoMaterial.dispose();
  }
}