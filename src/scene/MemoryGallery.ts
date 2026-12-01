import * as THREE from 'three';
import gsap from 'gsap';
import type { MemoryPhoto } from '../types/memory';
import { PhotoTile, SharedTileResources, TextureCache } from './PhotoTile';

export const GALLERY_CARD_SCALE = 1.14;
const BASE_ORBIT_SPEED = 0.055; // Gentle, slow circular orbit (rad/sec)

export class MemoryGallery {
  public readonly galleryGroup = new THREE.Group();
  private tiles: PhotoTile[] = [];
  private extraTiles: PhotoTile[] = [];
  private selectedTile: PhotoTile | null = null;
  private hoveredTile: PhotoTile | null = null;
  private isPaused = false;
  private orbitTime = 0;
  private orbitElapsed = 0;

  private pointerX = 0;
  private pointerY = 0;
  private cameraParallaxX = 0;
  private cameraParallaxY = 0;

  // Dragging state for repositioning cards in Gallery Mode
  private draggingTile: PhotoTile | null = null;
  private readonly dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  private readonly dragOffset = new THREE.Vector3();
  private readonly dragIntersect = new THREE.Vector3();
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();

  private readonly tempVec = new THREE.Vector3();
  private readonly tempQuat = new THREE.Quaternion();
  private readonly tempEuler = new THREE.Euler();

  constructor(
    private readonly scene: THREE.Scene,
    private readonly sharedResources: SharedTileResources,
    private readonly textureCache: TextureCache
  ) {
    this.galleryGroup.visible = false;
    this.scene.add(this.galleryGroup);
  }

  attachCubeTiles(cubeTiles: PhotoTile[], elapsed = 0): void {
    this.tiles = cubeTiles.slice();
    this.orbitTime = 0;
    this.orbitElapsed = elapsed;
    for (const tile of this.tiles) {
      this.galleryGroup.attach(tile.group);
    }
    this.galleryGroup.visible = true;
    this.computeCircularOrbitLayout(this.tiles, elapsed);
  }

  computeCircularOrbitLayout(targetTiles: PhotoTile[], elapsed = 0): void {
    const aspect = (window.innerWidth || 1) / Math.max(window.innerHeight || 1, 1);
    const radiusScale = aspect < 0.78 ? 0.68 : aspect < 1.1 ? 0.86 : 1.0;

    // 3 concentric orbital rings at staggered heights so all 54 cards form an open 3D circular carousel
    const rings = [
      { count: 16, radius: 4.55 * radiusScale, y: 1.95, yJitter: 0.28, speed: 0.92 },
      { count: 22, radius: 6.15 * radiusScale, y: 0.0, yJitter: 0.34, speed: 1.0 },
      { count: 16, radius: 4.55 * radiusScale, y: -1.95, yJitter: 0.28, speed: 0.92 }
    ];

    let cursor = 0;
    for (let rIdx = 0; rIdx < rings.length && cursor < targetTiles.length; rIdx++) {
      const ring = rings[rIdx];
      const sliceCount = Math.min(ring.count, targetTiles.length - cursor);
      const angleOffset = rIdx * (Math.PI / ring.count);

      for (let k = 0; k < sliceCount; k++) {
        const tile = targetTiles[cursor++];
        const angle = (k / sliceCount) * Math.PI * 2 + angleOffset;
        const radius = ring.radius + Math.sin(k * 1.9 + rIdx) * 0.24 * radiusScale;
        const y = ring.y + Math.sin(k * 2.3 + rIdx * 1.4) * ring.yJitter;

        tile.orbitRadius = radius;
        tile.orbitBaseAngle = angle;
        tile.orbitBaseY = y;
        tile.orbitSpeedFactor = ring.speed;

        this.computeOrbitTransform(tile, 0, tile.galleryAnchorPos, tile.galleryAnchorQuat, elapsed);
      }
    }

    // Overflow fallback if more than 54 tiles are passed
    while (cursor < targetTiles.length) {
      const tile = targetTiles[cursor];
      const angle = (cursor / targetTiles.length) * Math.PI * 2;
      tile.orbitRadius = 5.4 * radiusScale;
      tile.orbitBaseAngle = angle;
      tile.orbitBaseY = ((cursor % 5) - 2) * 0.85;
      tile.orbitSpeedFactor = 1;
      this.computeOrbitTransform(tile, 0, tile.galleryAnchorPos, tile.galleryAnchorQuat, elapsed);
      cursor++;
    }
  }

  advanceOrbitClock(delta: number, elapsed: number, reducedMotion: boolean): void {
    const orbitRate = reducedMotion ? 0.25 : 1.0;
    this.orbitTime += delta * orbitRate;
    this.orbitElapsed = elapsed;
  }

  getOrbitTransform(
    tile: PhotoTile,
    outPos: THREE.Vector3,
    outQuat: THREE.Quaternion,
    reducedMotion: boolean
  ): void {
    this.computeOrbitTransform(
      tile,
      this.orbitTime,
      outPos,
      outQuat,
      reducedMotion ? 0 : this.orbitElapsed
    );
  }

  private computeOrbitTransform(
    tile: PhotoTile,
    orbitTime: number,
    outPos: THREE.Vector3,
    outQuat: THREE.Quaternion,
    elapsed = 0
  ): void {
    const angle = tile.orbitBaseAngle + orbitTime * BASE_ORBIT_SPEED * tile.orbitSpeedFactor;
    const x = Math.cos(angle) * tile.orbitRadius;
    const z = Math.sin(angle) * tile.orbitRadius;
    const waveY =
      elapsed > 0
        ? Math.sin(elapsed * tile.floatSpeed + tile.floatPhase) * tile.floatAmp
        : 0;
    const y = tile.orbitBaseY + waveY;

    outPos.set(x, y, z);

    // Face radially outward around the circle so cards sweep naturally in 3D perspective
    const yaw = Math.atan2(x, z);
    const pitch = THREE.MathUtils.clamp(-y * 0.045, -0.18, 0.18);
    const roll = elapsed > 0 ? Math.sin(elapsed * 0.35 + tile.floatPhase) * 0.025 : 0;
    this.tempEuler.set(pitch, yaw, roll, 'YXZ');
    outQuat.setFromEuler(this.tempEuler);
  }

  async addNewPhotoCards(photos: MemoryPhoto[], reducedMotion: boolean): Promise<void> {
    if (photos.length === 0) return;
    const aspect = (window.innerWidth || 1) / Math.max(window.innerHeight || 1, 1);
    const radiusScale = aspect < 0.78 ? 0.68 : aspect < 1.1 ? 0.86 : 1.0;

    for (let i = 0; i < photos.length; i++) {
      const photo = photos[i];
      const tile = new PhotoTile(
        this.tiles.length + this.extraTiles.length + i,
        this.sharedResources,
        this.textureCache
      );
      await tile.assignPhoto(photo);
      tile.setCropProgress(1);

      tile.orbitRadius = THREE.MathUtils.lerp(4.4, 6.2, Math.random()) * radiusScale;
      tile.orbitBaseAngle = Math.random() * Math.PI * 2 - this.orbitTime * BASE_ORBIT_SPEED;
      tile.orbitBaseY = THREE.MathUtils.lerp(-1.8, 1.8, Math.random());
      tile.orbitSpeedFactor = 1;

      this.computeOrbitTransform(
        tile,
        this.orbitTime,
        tile.galleryAnchorPos,
        tile.galleryAnchorQuat,
        this.orbitElapsed
      );

      tile.group.position.copy(tile.galleryAnchorPos);
      tile.group.quaternion.copy(tile.galleryAnchorQuat);
      tile.group.scale.setScalar(0.01);
      tile.setOpacity(this.selectedTile ? 0.42 : 1);

      this.galleryGroup.add(tile.group);
      this.extraTiles.push(tile);

      gsap.to(tile.group.scale, {
        x: GALLERY_CARD_SCALE,
        y: GALLERY_CARD_SCALE,
        z: GALLERY_CARD_SCALE,
        duration: reducedMotion ? 0.25 : 0.75,
        ease: 'power3.out'
      });
    }
  }

  getAllActiveTiles(): PhotoTile[] {
    return [...this.tiles, ...this.extraTiles];
  }

  getInteractiveMeshes(): THREE.Object3D[] {
    const meshes: THREE.Object3D[] = [];
    for (const tile of this.getAllActiveTiles()) {
      meshes.push(tile.photoMesh, tile.chassisMesh);
    }
    return meshes;
  }

  findTileByObject(obj: THREE.Object3D): PhotoTile | null {
    for (const tile of this.getAllActiveTiles()) {
      if (obj === tile.photoMesh || obj === tile.chassisMesh) {
        return tile;
      }
    }
    return null;
  }

  getSelectedTile(): PhotoTile | null {
    return this.selectedTile;
  }

  selectTile(tile: PhotoTile, camera: THREE.PerspectiveCamera, reducedMotion: boolean): void {
    const previous = this.selectedTile;
    if (previous && previous !== tile) {
      this.returnTileToAnchor(previous, reducedMotion);
    }

    this.selectedTile = tile;
    const isMobile = window.innerWidth < 768;
    const focusDist = isMobile ? 5.1 : 4.55;

    // Position focused card cleanly along camera forward vector with desktop/mobile offset
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);

    const targetPos = camera.position
      .clone()
      .addScaledVector(forward, focusDist)
      .addScaledVector(right, isMobile ? 0 : -1.08)
      .addScaledVector(up, isMobile ? 0.85 : 0.04);

    const targetScale = isMobile ? 1.54 : 1.84;

    gsap.killTweensOf(tile.group.position);
    gsap.killTweensOf(tile.group.scale);

    const dur = reducedMotion ? 0.18 : 0.36;
    gsap.to(tile.group.position, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: dur,
      ease: 'power3.out'
    });
    gsap.to(tile.group.scale, {
      x: targetScale,
      y: targetScale,
      z: targetScale,
      duration: dur,
      ease: 'power3.out'
    });

    const startQuat = tile.group.quaternion.clone();
    const targetQuat = camera.quaternion.clone();
    const proxy = { t: 0 };
    gsap.to(proxy, {
      t: 1,
      duration: dur,
      ease: 'power3.out',
      onUpdate: () => {
        tile.group.quaternion.slerpQuaternions(startQuat, targetQuat, proxy.t);
      }
    });

    tile.setHighlight(1);
    tile.setOpacity(1);

    for (const other of this.getAllActiveTiles()) {
      if (other !== tile) {
        other.setHighlight(0);
        gsap.to(other.photoMaterial, {
          opacity: 0.42,
          duration: reducedMotion ? 0.15 : 0.45,
          ease: 'power2.out'
        });
      }
    }
  }

  deselectTile(reducedMotion: boolean): void {
    const current = this.selectedTile;
    if (!current) return;
    this.selectedTile = null;
    this.returnTileToAnchor(current, reducedMotion);

    for (const other of this.getAllActiveTiles()) {
      gsap.to(other.photoMaterial, {
        opacity: 1,
        duration: reducedMotion ? 0.15 : 0.45,
        ease: 'power2.out'
      });
    }
  }

  private returnTileToAnchor(tile: PhotoTile, reducedMotion: boolean): void {
    const dur = reducedMotion ? 0.18 : 0.34;
    gsap.killTweensOf(tile.group.position);
    gsap.killTweensOf(tile.group.scale);

    const targetPos = new THREE.Vector3();
    const targetQuat = new THREE.Quaternion();
    this.computeOrbitTransform(tile, this.orbitTime, targetPos, targetQuat, this.orbitElapsed);

    gsap.to(tile.group.position, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: dur,
      ease: 'power3.out'
    });
    gsap.to(tile.group.scale, {
      x: GALLERY_CARD_SCALE,
      y: GALLERY_CARD_SCALE,
      z: GALLERY_CARD_SCALE,
      duration: dur,
      ease: 'power3.out'
    });

    const startQuat = tile.group.quaternion.clone();
    const proxy = { t: 0 };
    gsap.to(proxy, {
      t: 1,
      duration: dur,
      ease: 'power3.out',
      onUpdate: () => {
        tile.group.quaternion.slerpQuaternions(startQuat, targetQuat, proxy.t);
      }
    });
    tile.setHighlight(0);
  }

  setHoveredTile(tile: PhotoTile | null): void {
    if (this.hoveredTile === tile) return;
    if (this.hoveredTile && this.hoveredTile !== this.selectedTile) {
      this.hoveredTile.setHighlight(0);
    }
    this.hoveredTile = tile;
    if (tile && tile !== this.selectedTile) {
      tile.setHighlight(0.65);
    }
  }

  startDrag(tile: PhotoTile, clientX: number, clientY: number, camera: THREE.PerspectiveCamera): void {
    if (tile === this.selectedTile) return;
    this.draggingTile = tile;
    gsap.killTweensOf(tile.group.position);

    const normal = new THREE.Vector3(0, 0, 1).applyQuaternion(camera.quaternion);
    this.dragPlane.setFromNormalAndCoplanarPoint(normal, tile.group.position);

    this.updateRaycaster(clientX, clientY, camera);
    if (this.raycaster.ray.intersectPlane(this.dragPlane, this.dragIntersect)) {
      this.dragOffset.copy(tile.group.position).sub(this.dragIntersect);
    } else {
      this.dragOffset.set(0, 0, 0);
    }
  }

  moveDrag(clientX: number, clientY: number, camera: THREE.PerspectiveCamera): void {
    if (!this.draggingTile) return;
    this.updateRaycaster(clientX, clientY, camera);
    if (this.raycaster.ray.intersectPlane(this.dragPlane, this.dragIntersect)) {
      const pos = this.dragIntersect.add(this.dragOffset);
      this.draggingTile.group.position.copy(pos);

      // Update cylindrical orbit parameters so it resumes circling from its new placement
      this.draggingTile.orbitRadius = Math.max(1.5, Math.hypot(pos.x, pos.z));
      this.draggingTile.orbitBaseY = pos.y;
      this.draggingTile.orbitBaseAngle =
        Math.atan2(pos.z, pos.x) -
        this.orbitTime * BASE_ORBIT_SPEED * this.draggingTile.orbitSpeedFactor;
    }
  }

  endDrag(): void {
    this.draggingTile = null;
  }

  private updateRaycaster(clientX: number, clientY: number, camera: THREE.PerspectiveCamera): void {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.pointerNdc.x = (clientX / w) * 2 - 1;
    this.pointerNdc.y = -(clientY / h) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, camera);
  }

  setPointerNormalized(nx: number, ny: number): void {
    this.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
    this.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
  }

  setPaused(paused: boolean): void {
    this.isPaused = paused;
  }

  clearExtraTiles(): void {
    for (const tile of this.extraTiles) {
      gsap.killTweensOf(tile.group.position);
      gsap.killTweensOf(tile.group.scale);
      this.galleryGroup.remove(tile.group);
      tile.dispose();
    }
    this.extraTiles = [];
  }

  getExtraTiles(): PhotoTile[] {
    return this.extraTiles.slice();
  }

  hide(): void {
    this.selectedTile = null;
    this.hoveredTile = null;
    this.draggingTile = null;
    this.galleryGroup.visible = false;
  }

  update(
    delta: number,
    elapsed: number,
    camera: THREE.PerspectiveCamera,
    baseCamZ: number,
    reducedMotion: boolean
  ): void {
    if (!this.galleryGroup.visible) return;

    // Gentle camera parallax from slightly elevated angle to showcase the circular orbit
    const parallaxStrength = this.selectedTile ? 0.14 : reducedMotion ? 0.2 : 0.65;
    const damp = 1 - Math.exp(-delta * 3.2);
    this.cameraParallaxX += (this.pointerX * parallaxStrength - this.cameraParallaxX) * damp;
    this.cameraParallaxY += (this.pointerY * parallaxStrength * 0.55 - this.cameraParallaxY) * damp;

    if (!this.isPaused) {
      camera.position.x += (this.cameraParallaxX - camera.position.x) * damp;
      camera.position.y += (1.65 + this.cameraParallaxY - camera.position.y) * damp;
      camera.position.z += (baseCamZ - camera.position.z) * damp;
      camera.lookAt(0, 0, 0);
    }

    if (this.isPaused) return;

    const orbitRate = reducedMotion ? 0.25 : 1.0;
    this.orbitTime += delta * orbitRate;
    this.orbitElapsed = elapsed;

    const allTiles = this.getAllActiveTiles();
    const posDamp = 1 - Math.exp(-delta * 6.5);
    const rotDamp = 1 - Math.exp(-delta * 6.5);

    for (let i = 0; i < allTiles.length; i++) {
      const tile = allTiles[i];
      if (tile === this.selectedTile || tile === this.draggingTile) continue;

      this.computeOrbitTransform(
        tile,
        this.orbitTime,
        this.tempVec,
        this.tempQuat,
        reducedMotion ? 0 : elapsed
      );
      tile.group.position.lerp(this.tempVec, posDamp);
      tile.group.quaternion.slerp(this.tempQuat, rotDamp);
    }
  }
}