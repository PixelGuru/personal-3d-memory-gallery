import * as THREE from 'three';
import gsap from 'gsap';
import type { PhotoLibrary } from '../library/PhotoLibrary';
import { CubeManager } from './CubeManager';
import { GALLERY_CARD_SCALE, MemoryGallery } from './MemoryGallery';
import { SceneManager } from './SceneManager';

export class AnimationController {
  private activeTimeline: gsap.core.Timeline | null = null;

  constructor(
    private readonly sceneManager: SceneManager,
    private readonly cubeManager: CubeManager,
    private readonly memoryGallery: MemoryGallery
  ) { }

  getGalleryCameraZ(): number {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    const aspect = w / Math.max(h, 1);
    if (aspect < 0.72) return 15.6;
    if (aspect < 1.0) return 14.2;
    return 13.2;
  }

  async explodeCubeToGallery(reducedMotion: boolean, elapsed = 0): Promise<void> {
    this.killActive();
    this.cubeManager.cubeGroup.updateMatrixWorld(true);
    this.memoryGallery.setPaused(true);
    this.memoryGallery.attachCubeTiles(this.cubeManager.tiles, elapsed);

    const camera = this.sceneManager.camera;
    const targetCamZ = this.getGalleryCameraZ();
    const tiles = this.cubeManager.tiles;
    const maxStagger =
      reducedMotion || tiles.length === 0
        ? 0
        : ((tiles.length - 1) % 9) * 0.045 + Math.floor((tiles.length - 1) / 9) * 0.08;
    const tileDur = reducedMotion ? 0.6 : 3.1;
    const totalDuration = reducedMotion ? 0.7 : Math.max(3.8, maxStagger + tileDur);

    return new Promise((resolve) => {
      const tl = gsap.timeline({
        onComplete: () => {
          this.cubeManager.coreMesh.visible = false;
          this.memoryGallery.setPaused(false);
          this.activeTimeline = null;
          resolve();
        }
      });
      this.activeTimeline = tl;

      // Fade and shrink inner core smoothly
      const coreMat = this.cubeManager.coreMesh.material as THREE.MeshStandardMaterial;
      tl.to(
        coreMat,
        {
          opacity: 0,
          duration: reducedMotion ? 0.3 : 1.25,
          ease: 'power2.inOut'
        },
        0
      );
      tl.to(
        this.cubeManager.coreMesh.scale,
        {
          x: 0.4,
          y: 0.4,
          z: 0.4,
          duration: reducedMotion ? 0.3 : 1.3,
          ease: 'power2.inOut'
        },
        0
      );

      // Camera smoothly opens up to a slightly elevated angle showing the circular orbit
      tl.to(
        camera.position,
        {
          x: 0,
          y: 1.65,
          z: targetCamZ,
          duration: totalDuration,
          ease: 'power2.inOut',
          onUpdate: () => camera.lookAt(0, 0, 0)
        },
        0
      );

      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];
        const startPos = tile.group.position.clone();
        const startQuat = tile.group.quaternion.clone();
        const startScale = tile.group.scale.x;
        const endPos = tile.galleryAnchorPos.clone();
        const endQuat = tile.galleryAnchorQuat.clone();

        // Subtle curved arc midpoint outward from cube center
        const radial = startPos.clone().normalize();
        if (radial.lengthSq() < 0.001) radial.set(0, 0, 1);
        const midPos = startPos
          .clone()
          .lerp(endPos, 0.42)
          .addScaledVector(radial, reducedMotion ? 0.25 : 1.45);

        const stagger = reducedMotion ? 0 : (i % 9) * 0.045 + Math.floor(i / 9) * 0.08;
        const proxy = { t: 0 };

        tl.to(
          proxy,
          {
            t: 1,
            duration: tileDur,
            ease: 'power2.inOut',
            onUpdate: () => {
              const p = proxy.t;
              // Quadratic Bezier interpolation: start -> mid -> end
              const inv = 1 - p;
              tile.group.position.set(
                inv * inv * startPos.x + 2 * inv * p * midPos.x + p * p * endPos.x,
                inv * inv * startPos.y + 2 * inv * p * midPos.y + p * p * endPos.y,
                inv * inv * startPos.z + 2 * inv * p * midPos.z + p * p * endPos.z
              );

              tile.group.quaternion.slerpQuaternions(startQuat, endQuat, p);
              const s = THREE.MathUtils.lerp(startScale, GALLERY_CARD_SCALE, p);
              tile.group.scale.setScalar(s);
              tile.setCropProgress(p);
            }
          },
          stagger
        );
      }
    });
  }

  async resetGalleryToCube(
    newArrangement: string[],
    library: PhotoLibrary,
    reducedMotion: boolean
  ): Promise<void> {
    this.killActive();
    this.memoryGallery.deselectTile(true);
    this.memoryGallery.setPaused(true);

    const camera = this.sceneManager.camera;
    const cubeBaseZ = this.sceneManager.computeBaseDistance(window.innerWidth, window.innerHeight);

    // Prepare cube target world matrix at a clean three-quarter orientation
    this.cubeManager.cubeGroup.scale.setScalar(1);
    this.cubeManager.cubeGroup.updateMatrixWorld(true);
    const cubeWorldMatrix = this.cubeManager.cubeGroup.matrixWorld.clone();
    const cubeWorldQuat = new THREE.Quaternion();
    this.cubeManager.cubeGroup.getWorldQuaternion(cubeWorldQuat);

    // Trigger texture updates in background during flight so onComplete doesn't stall
    const syncPromise = this.cubeManager.syncWithLibrary(newArrangement);

    const tiles = this.cubeManager.tiles;
    const extraTiles = this.memoryGallery.getExtraTiles();
    const maxStagger =
      reducedMotion || tiles.length === 0
        ? 0
        : ((tiles.length - 1) % 9) * 0.04 + Math.floor((tiles.length - 1) / 9) * 0.055;
    const tileDur = reducedMotion ? 0.55 : 2.95;
    const convergeDur = reducedMotion ? 0.65 : Math.max(3.45, maxStagger + tileDur);

    // Ensure library reference is acknowledged (sync already uses library)
    void library;

    return new Promise((resolve) => {
      const tl = gsap.timeline({
        onComplete: () => {
          this.memoryGallery.clearExtraTiles();
          this.memoryGallery.hide();
          this.cubeManager.reattachAllTilesToCube();
          this.activeTimeline = null;

          // Ensure any late texture sync finishes cleanly without blocking frame transition
          void syncPromise;
          resolve();
        }
      });
      this.activeTimeline = tl;

      // Return camera smoothly to Cube Mode distance
      tl.to(
        camera.position,
        {
          x: 0,
          y: 0,
          z: cubeBaseZ,
          duration: convergeDur,
          ease: 'power2.inOut',
          onUpdate: () => camera.lookAt(0, 0, 0)
        },
        0
      );

      // Fade any extra tiles (beyond the 54 cube tiles) cleanly into center
      for (const extra of extraTiles) {
        tl.to(
          extra.group.position,
          {
            x: 0,
            y: 0,
            z: 0,
            duration: convergeDur * 0.75,
            ease: 'power2.inOut'
          },
          0
        );
        tl.to(
          extra.group.scale,
          {
            x: 0.01,
            y: 0.01,
            z: 0.01,
            duration: convergeDur * 0.75,
            ease: 'power2.inOut'
          },
          0
        );
      }

      // Bring core mesh back gently near the end of reconstruction
      const coreMat = this.cubeManager.coreMesh.material as THREE.MeshStandardMaterial;
      this.cubeManager.coreMesh.visible = true;
      this.cubeManager.coreMesh.scale.setScalar(0.35);
      coreMat.opacity = 0;

      tl.to(
        coreMat,
        {
          opacity: 1,
          duration: reducedMotion ? 0.25 : 1.05,
          ease: 'power2.out'
        },
        convergeDur * 0.52
      );
      tl.to(
        this.cubeManager.coreMesh.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: reducedMotion ? 0.3 : 1.15,
          ease: 'power2.out'
        },
        convergeDur * 0.48
      );

      // Animate each of the 54 tiles along a graceful inward curve to its exact cube face slot
      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];
        const startPos = tile.group.position.clone();
        const startQuat = tile.group.quaternion.clone();
        const startScale = tile.group.scale.x;

        const targetPos = tile.cubeLocalPos.clone().applyMatrix4(cubeWorldMatrix);
        const targetQuat = cubeWorldQuat.clone().multiply(tile.cubeLocalQuat);

        // Gentle orbital swirl midpoint as memories gather
        const swirlAngle = (i / tiles.length) * Math.PI * 0.65;
        const midPos = startPos.clone().lerp(targetPos, 0.52);
        if (!reducedMotion) {
          midPos.x += Math.cos(swirlAngle) * 0.75;
          midPos.y += Math.sin(swirlAngle) * 0.5;
        }

        const stagger = reducedMotion ? 0 : (i % 9) * 0.04 + Math.floor(i / 9) * 0.055;
        const proxy = { t: 0 };

        tl.to(
          proxy,
          {
            t: 1,
            duration: tileDur,
            ease: 'power2.inOut',
            onUpdate: () => {
              const p = proxy.t;
              const inv = 1 - p;
              tile.group.position.set(
                inv * inv * startPos.x + 2 * inv * p * midPos.x + p * p * targetPos.x,
                inv * inv * startPos.y + 2 * inv * p * midPos.y + p * p * targetPos.y,
                inv * inv * startPos.z + 2 * inv * p * midPos.z + p * p * targetPos.z
              );
              tile.group.quaternion.slerpQuaternions(startQuat, targetQuat, p);
              tile.group.scale.setScalar(THREE.MathUtils.lerp(startScale, 1, p));
              tile.setCropProgress(1 - p);
              tile.setOpacity(1);
              tile.setHighlight(0);
            }
          },
          stagger
        );
      }
    });
  }

  private killActive(): void {
    if (this.activeTimeline) {
      this.activeTimeline.kill();
      this.activeTimeline = null;
    }
  }
}