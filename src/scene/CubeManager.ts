import * as THREE from 'three';
import { PhotoLibrary, TOTAL_CUBE_TILES } from '../library/PhotoLibrary';
import type { MemoryPhoto } from '../types/memory';
import { PhotoTile, SharedTileResources, TextureCache } from './PhotoTile';

interface FaceSpec {
  normal: THREE.Vector3;
  up: THREE.Vector3;
  right: THREE.Vector3;
}

const FACE_SPECS: FaceSpec[] = [
  { normal: new THREE.Vector3(0, 0, 1), up: new THREE.Vector3(0, 1, 0), right: new THREE.Vector3(1, 0, 0) }, // Front
  { normal: new THREE.Vector3(0, 0, -1), up: new THREE.Vector3(0, 1, 0), right: new THREE.Vector3(-1, 0, 0) }, // Back
  { normal: new THREE.Vector3(1, 0, 0), up: new THREE.Vector3(0, 1, 0), right: new THREE.Vector3(0, 0, -1) }, // Right
  { normal: new THREE.Vector3(-1, 0, 0), up: new THREE.Vector3(0, 1, 0), right: new THREE.Vector3(0, 0, 1) }, // Left
  { normal: new THREE.Vector3(0, 1, 0), up: new THREE.Vector3(0, 0, -1), right: new THREE.Vector3(1, 0, 0) }, // Top
  { normal: new THREE.Vector3(0, -1, 0), up: new THREE.Vector3(0, 0, 1), right: new THREE.Vector3(1, 0, 0) } // Bottom
];

const TILE_PITCH = 0.98;
const FACE_OFFSET = 1.47;

export class CubeManager {
  public readonly cubeGroup = new THREE.Group();
  public readonly coreMesh: THREE.Mesh;
  public readonly tiles: PhotoTile[] = [];

  private readonly sharedResources = new SharedTileResources();
  private readonly coreMaterial: THREE.MeshStandardMaterial;
  private readonly coreGeometry: THREE.BoxGeometry;

  private baseRotX = 0.42;
  private baseRotY = -0.58;
  private pointerTargetX = 0;
  private pointerTargetY = 0;
  private pointerCurrentX = 0;
  private pointerCurrentY = 0;
  private hoverMix = 0;
  private isHovered = false;

  constructor(
    private readonly scene: THREE.Scene,
    private readonly library: PhotoLibrary,
    private readonly textureCache: TextureCache
  ) {
    this.coreGeometry = new THREE.BoxGeometry(2.74, 2.74, 2.74);
    this.coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x050507,
      roughness: 0.55,
      metalness: 0.35,
      transparent: true,
      opacity: 1
    });
    this.coreMesh = new THREE.Mesh(this.coreGeometry, this.coreMaterial);
    this.cubeGroup.add(this.coreMesh);

    this.cubeGroup.rotation.set(this.baseRotX, this.baseRotY, 0);
    this.scene.add(this.cubeGroup);

    this.createTiles();
  }

  private createTiles(): void {
    const basis = new THREE.Matrix4();
    let index = 0;

    for (let faceIdx = 0; faceIdx < FACE_SPECS.length; faceIdx++) {
      const face = FACE_SPECS[faceIdx];
      basis.makeBasis(face.right, face.up, face.normal);
      const faceQuat = new THREE.Quaternion().setFromRotationMatrix(basis);

      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          const tile = new PhotoTile(index, this.sharedResources, this.textureCache);
          const u = (col - 1) * TILE_PITCH;
          const v = (1 - row) * TILE_PITCH;

          tile.cubeLocalPos
            .copy(face.normal)
            .multiplyScalar(FACE_OFFSET)
            .addScaledVector(face.right, u)
            .addScaledVector(face.up, v);
          tile.cubeLocalQuat.copy(faceQuat);

          tile.group.position.copy(tile.cubeLocalPos);
          tile.group.quaternion.copy(tile.cubeLocalQuat);

          this.cubeGroup.add(tile.group);
          this.tiles.push(tile);
          index++;
        }
      }
    }
  }

  async syncWithLibrary(slotOrder?: string[]): Promise<void> {
    const arrangement = slotOrder ?? this.library.getCubeArrangement();
    const tasks: Promise<void>[] = [];

    for (let i = 0; i < TOTAL_CUBE_TILES; i++) {
      const tile = this.tiles[i];
      const photoId = arrangement[i] ?? null;
      const photo: MemoryPhoto | null = photoId ? (this.library.getPhoto(photoId) ?? null) : null;
      tasks.push(tile.assignPhoto(photo));
    }

    await Promise.all(tasks);
  }

  setPointerNormalized(nx: number, ny: number): void {
    this.pointerTargetX = THREE.MathUtils.clamp(nx, -1, 1);
    this.pointerTargetY = THREE.MathUtils.clamp(ny, -1, 1);
  }

  setHovered(hovered: boolean): void {
    this.isHovered = hovered;
  }

  getInteractiveMeshes(): THREE.Object3D[] {
    const list: THREE.Object3D[] = [this.coreMesh];
    for (const tile of this.tiles) {
      list.push(tile.photoMesh, tile.chassisMesh);
    }
    return list;
  }

  reattachAllTilesToCube(): void {
    for (const tile of this.tiles) {
      if (tile.group.parent !== this.cubeGroup) {
        this.cubeGroup.add(tile.group);
      }
      tile.group.position.copy(tile.cubeLocalPos);
      tile.group.quaternion.copy(tile.cubeLocalQuat);
      tile.group.scale.set(1, 1, 1);
      tile.setCropProgress(0);
      tile.setOpacity(1);
      tile.setHighlight(0);
    }
    this.coreMesh.visible = true;
    this.coreMesh.scale.set(1, 1, 1);
    this.coreMaterial.opacity = 1;
  }

  update(delta: number, reducedMotion: boolean): void {
    const rotSpeedY = reducedMotion ? 0.045 : 0.14;
    const rotSpeedX = reducedMotion ? 0.018 : 0.055;

    this.baseRotY += delta * rotSpeedY;
    this.baseRotX += delta * rotSpeedX;

    const damp = 1 - Math.exp(-delta * 4.5);
    this.pointerCurrentX += (this.pointerTargetX - this.pointerCurrentX) * damp;
    this.pointerCurrentY += (this.pointerTargetY - this.pointerCurrentY) * damp;

    const pointerScale = reducedMotion ? 0.06 : 0.22;
    this.cubeGroup.rotation.x = this.baseRotX + this.pointerCurrentY * pointerScale;
    this.cubeGroup.rotation.y = this.baseRotY + this.pointerCurrentX * pointerScale;

    const targetHover = this.isHovered ? 1 : 0;
    this.hoverMix += (targetHover - this.hoverMix) * (1 - Math.exp(-delta * 7));
    const scale = 1 + this.hoverMix * 0.025;
    this.cubeGroup.scale.setScalar(scale);
  }

  getSharedResources(): SharedTileResources {
    return this.sharedResources;
  }

  dispose(): void {
    for (const tile of this.tiles) {
      tile.dispose();
    }
    this.coreGeometry.dispose();
    this.coreMaterial.dispose();
    this.sharedResources.dispose();
  }
}
