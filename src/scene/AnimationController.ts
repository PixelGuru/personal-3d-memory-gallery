import * as THREE from 'three';
import gsap from 'gsap';
import type { PhotoLibrary } from '../library/PhotoLibrary';
import { CubeManager } from './CubeManager';
import { GALLERY_CARD_SCALE, MemoryGallery } from './MemoryGallery';
import { SceneManager } from './SceneManager';

export class AnimationController {
  private activeTimeline: gsap.core.Timeline | null = null;
  private resetRotationBlend = 0;

  constructor(
    private readonly sceneManager: SceneManager,
    private readonly cubeManager: CubeManager,
    private readonly memoryGallery: MemoryGallery
  ) {}

  getGalleryCameraZ(): number {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    const aspect = w / Math.max(h, 1);
    if (aspect < 0.72) return 15.6;
    if (aspect < 1.0) return 14.2;
    return 13.2;
  }

  getResetRotationBlend(): number {
    return this.resetRotationBlend;
  }

  async explodeCubeToGallery(reducedMotion: boolean): Promise<void> {
    this.killActive();
    this.cubeManager.cubeGroup.updateMatrixWorld(true);
    this.memoryGallery.setPaused(true);
    this.memoryGallery.attachCubeTiles(this.cubeManager.tiles);

    const camera = this.sceneManager.camera;
    const targetCamZ = this.getGalleryCameraZ();
    const tiles = this.cubeManager.tiles;
    const tileDur = reducedMotion ? 0.6 : 3.0;
    const maxStagger = reducedMotion ? 0 : 8 * 0.04 + 5 * 0.07;
    const totalDuration = tileDur + maxStagger;

    const liveEndPos = new THREE.Vector3();
    const liveEndQuat = new THREE.Quaternion();
    const midPos = new THREE.Vector3();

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

      // Camera glides smoothly into the slightly elevated circular gallery vantage point
      tl.to(
        camera.position,
        {
          x: 0,
          y: 1.65,
          z: targetCamZ,
          duration: totalDuration,
          ease: 'sine.inOut',
          onUpdate: () => camera.lookAt(0, 0, 0)
        },
        0
      );

      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];
        const startPos = tile.group.position.clone();
        const startQuat = tile.group.quaternion.clone();
        const startScale = tile.group.scale.x;

        const radial = startPos.clone().normalize();
        if (radial.lengthSq() < 0.001) radial.set(0, 0, 1);

        const stagger = reducedMotion ? 0 : (i % 9) * 0.04 + Math.floor(i / 9) * 0.07;
        const proxy = { t: 0 };

        tl.to(
          proxy,
          {
            t: 1,
            duration: tileDur,
            ease: 'sine.inOut',
            onUpdate: () => {
              const p = proxy.t;
              // Track the live orbiting target so each tile merges seamlessly into motion with zero hitch
              this.memoryGallery.getOrbitTransform(tile, liveEndPos, liveEndQuat, reducedMotion);

              midPos
                .copy(startPos)
                .lerp(liveEndPos, 0.42)
                .addScaledVector(radial, reducedMotion ? 0.25 : 1.4);

              const inv = 1 - p;
              tile.group.position.set(
                inv * inv * startPos.x + 2 * inv * p * midPos.x + p * p * liveEndPos.x,
                inv * inv * startPos.y + 2 * inv * p * midPos.y + p * p * liveEndPos.y,
                inv * inv * startPos.z + 2 * inv * p * midPos.z + p * p * liveEndPos.z
              );

              tile.group.quaternion.slerpQuaternions(startQuat, liveEndQuat, p);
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

    // Ensure shuffled textures are ready before final snap so onComplete has zero async delay
    await this.cubeManager.syncWithLibrary(newArrangement);

    const camera = this.sceneManager.camera;
    const cubeBaseZ = this.sceneManager.computeBaseDistance(window.innerWidth, window.innerHeight);

    this.cubeManager.cubeGroup.scale.setScalar(1);
    this.resetRotationBlend = 0;

    const tiles = this.cubeManager.tiles;
    const extraTiles = this.memoryGallery.getExtraTiles();
    const tileDur = reducedMotion ? 0.55 : 2.9;
    const maxStagger = reducedMotion ? 0 : 8 * 0.035 + 5 * 0.05;
    const convergeDur = tileDur + maxStagger;

    const liveWorldQuat = new THREE.Quaternion();
    const liveTargetPos = new THREE.Vector3();
    const liveTargetQuat = new THREE.Quaternion();
    const midPos = new THREE.Vector3();

    void library;

    return new Promise((resolve) => {
      const tl = gsap.timeline({
        onComplete: () => {
          this.resetRotationBlend = 1;
          this.memoryGallery.clearExtraTiles();
          this.memoryGallery.hide();
          this.cubeManager.reattachAllTilesToCube();
          this.activeTimeline = null;
          resolve();
        }
      });
      this.activeTimeline = tl;

      // Smoothly ramp cube rotation up during the second half of convergence so handoff is seamless
      tl.to(
        this,
        {
          resetRotationBlend: 1,
          duration: convergeDur * 0.55,
          ease: 'sine.inOut'
        },
        convergeDur * 0.45
      );

      // Return camera smoothly to Cube Mode distance
      tl.to(
        camera.position,
        {
          x: 0,
          y: 0,
          z: cubeBaseZ,
          duration: convergeDur,
          ease: 'sine.inOut',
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
            duration: convergeDur * 0.72,
            ease: 'sine.inOut'
          },
          0
        );
        tl.to(
          extra.group.scale,
          {
            x: 0.01,
            y: 0.01,
            z: 0.01,
            duration: convergeDur * 0.72,
            ease: 'sine.inOut'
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

      // Animate each of the 54 tiles along a graceful inward curve to its live rotating cube slot
      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];
        const startPos = tile.group.position.clone();
        const startQuat = tile.group.quaternion.clone();
        const startScale = tile.group.scale.x;

        const swirlAngle = (i / tiles.length) * Math.PI * 0.65;
        const stagger = reducedMotion ? 0 : (i % 9) * 0.035 + Math.floor(i / 9) * 0.05;
        const proxy = { t: 0 };

        tl.to(
          proxy,
          {
            t: 1,
            duration: tileDur,
            ease: 'sine.inOut',
            onUpdate: () => {
              const p = proxy.t;
              this.cubeManager.cubeGroup.updateMatrixWorld(true);
              this.cubeManager.cubeGroup.getWorldQuaternion(liveWorldQuat);

              liveTargetPos
                .copy(tile.cubeLocalPos)
                .applyMatrix4(this.cubeManager.cubeGroup.matrixWorld);
              liveTargetQuat.copy(liveWorldQuat).multiply(tile.cubeLocalQuat);

              midPos.copy(startPos).lerp(liveTargetPos, 0.52);
              if (!reducedMotion) {
                midPos.x += Math.cos(swirlAngle) * 0.72;
                midPos.y += Math.sin(swirlAngle) * 0.48;
              }

              const inv = 1 - p;
              tile.group.position.set(
                inv * inv * startPos.x + 2 * inv * p * midPos.x + p * p * liveTargetPos.x,
                inv * inv * startPos.y + 2 * inv * p * midPos.y + p * p * liveTargetPos.y,
                inv * inv * startPos.z + 2 * inv * p * midPos.z + p * p * liveTargetPos.z
              );
              tile.group.quaternion.slerpQuaternions(startQuat, liveTargetQuat, p);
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
