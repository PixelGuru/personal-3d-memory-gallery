import './styles/main.css';
import { AmbientAudio } from './audio/AmbientAudio';
import { PhotoImporter } from './library/PhotoImporter';
import { PhotoLibrary } from './library/PhotoLibrary';
import { AnimationController } from './scene/AnimationController';
import { CubeManager } from './scene/CubeManager';
import { MemoryGallery } from './scene/MemoryGallery';
import { PhotoTile, TextureCache } from './scene/PhotoTile';
import { SceneManager } from './scene/SceneManager';
import { IndexedDBStorage } from './storage/IndexedDBStorage';
import type { AppMode, AppPreferences } from './types/memory';
import { LibraryUI } from './ui/LibraryUI';
import { NotePanel } from './ui/NotePanel';
import { OverlayControls } from './ui/OverlayControls';

class MemoryCubeApp {
  private readonly storage = new IndexedDBStorage();
  private readonly library = new PhotoLibrary(this.storage);
  private readonly importer = new PhotoImporter(this.library);
  private readonly audio = new AmbientAudio();

  private sceneManager!: SceneManager;
  private textureCache!: TextureCache;
  private cubeManager!: CubeManager;
  private memoryGallery!: MemoryGallery;
  private animationController!: AnimationController;

  private overlay!: OverlayControls;
  private notePanel!: NotePanel;
  private libraryUI!: LibraryUI;

  private mode: AppMode = 'CUBE';
  private prefs: AppPreferences = this.storage.getPreferences();

  private readonly canvas = document.getElementById('scene-canvas') as HTMLCanvasElement;
  private readonly photoFileInput = document.getElementById('photo-file-input') as HTMLInputElement;
  private readonly backupFileInput = document.getElementById('backup-file-input') as HTMLInputElement;
  private readonly dropOverlay = document.getElementById('drop-overlay') as HTMLDivElement;
  private readonly loadingScreen = document.getElementById('loading-screen') as HTMLDivElement;
  private readonly appRoot = document.getElementById('app') as HTMLDivElement;

  private pointerDownX = 0;
  private pointerDownY = 0;
  private pointerActive = false;
  private isDraggingCard = false;
  private dragCandidateTile: PhotoTile | null = null;
  private dragDepth = 0;

  async start(): Promise<void> {
    await this.library.init();

    this.sceneManager = new SceneManager(this.canvas);
    this.textureCache = new TextureCache(this.sceneManager.renderer);
    this.library.setTextureDisposeHandler((ids) => this.textureCache.disposeByIds(ids));

    this.cubeManager = new CubeManager(
      this.sceneManager.scene,
      this.library,
      this.textureCache
    );
    await this.cubeManager.syncWithLibrary();

    this.memoryGallery = new MemoryGallery(
      this.sceneManager.scene,
      this.cubeManager.getSharedResources(),
      this.textureCache
    );

    this.animationController = new AnimationController(
      this.sceneManager,
      this.cubeManager,
      this.memoryGallery
    );

    this.setupUI();
    this.bindInputs();
    this.bindDragAndDrop();

    this.sceneManager.onFrame((delta, elapsed) => {
      if (this.mode === 'CUBE') {
        this.cubeManager.update(delta, this.prefs.reducedMotion);
      } else if (this.mode === 'EXPLODING') {
        this.memoryGallery.advanceOrbitClock(delta, elapsed, this.prefs.reducedMotion);
      } else if (this.mode === 'GALLERY') {
        this.memoryGallery.update(
          delta,
          elapsed,
          this.sceneManager.camera,
          this.animationController.getGalleryCameraZ(),
          this.prefs.reducedMotion
        );
      } else if (this.mode === 'RESETTING') {
        const blend = this.animationController.getResetRotationBlend();
        if (blend > 0) {
          this.cubeManager.update(delta * blend, this.prefs.reducedMotion);
        }
      }
    });

    this.sceneManager.start();

    this.overlay.setMode(this.mode, this.library.getPhotoCount());
    this.overlay.setReducedMotionActive(this.prefs.reducedMotion);
    this.overlay.setAudioActive(false);

    // Smooth cinematic reveal
    requestAnimationFrame(() => {
      this.appRoot.classList.add('is-ready');
      this.loadingScreen.classList.add('is-hidden');
    });
  }

  private setupUI(): void {
    const hudRoot = document.getElementById('hud-root')!;
    const noteRoot = document.getElementById('note-root')!;
    const libraryRoot = document.getElementById('library-root')!;
    const toastRoot = document.getElementById('toast-root')!;

    this.overlay = new OverlayControls(hudRoot, toastRoot, {
      onOpenLibrary: () => this.libraryUI.open(),
      onResetCube: () => void this.handleResetToCube(),
      onToggleAudio: () => this.audio.toggle(),
      onToggleReducedMotion: () => {
        this.prefs.reducedMotion = !this.prefs.reducedMotion;
        this.storage.savePreferences(this.prefs);
        return this.prefs.reducedMotion;
      },
      onToggleFullscreen: () => this.toggleFullscreen()
    });

    // Auto-start melodic music on the very first user interaction (respecting browser autoplay rules)
    const startAudioOnGesture = (e: Event) => {
      window.removeEventListener('pointerdown', startAudioOnGesture);
      window.removeEventListener('keydown', startAudioOnGesture);
      const target = e.target as HTMLElement | null;
      if (target?.closest('.hud-audio-btn')) return;
      if (!this.audio.isUserMuted() && !this.audio.isEnabled()) {
        const started = this.audio.tryAutoStart();
        this.overlay.setAudioActive(started);
      }
    };
    window.addEventListener('pointerdown', startAudioOnGesture, { passive: true });
    window.addEventListener('keydown', startAudioOnGesture, { passive: true });

    this.notePanel = new NotePanel(noteRoot, {
      onSaveNote: async (photoId, note) => {
        await this.library.updateNote(photoId, note);
      },
      onClose: () => {
        this.notePanel.hide();
        this.memoryGallery.deselectTile(this.prefs.reducedMotion);
      },
      onNavigate: (direction) => {
        this.navigateGallerySelection(direction);
      }
    });

    this.libraryUI = new LibraryUI(libraryRoot, this.library, {
      onRequestAddPhotos: () => this.openPhotoPicker(),
      onDeletePhotos: async (ids) => {
        await this.handleDeletePhotos(ids);
      },
      onDeleteAllPhotos: async () => {
        await this.handleDeleteAllPhotos();
      },
      onSaveNote: async (photoId, note) => {
        await this.library.updateNote(photoId, note);
        if (this.notePanel.getCurrentPhotoId() === photoId) {
          const updated = this.library.getPhoto(photoId);
          if (updated) this.notePanel.show(updated);
        }
      },
      onExportBackup: async () => {
        await this.handleExportBackup();
      },
      onRequestImportBackup: () => {
        this.backupFileInput.value = '';
        this.backupFileInput.click();
      }
    });

    this.library.subscribe(() => {
      this.overlay.updatePhotoCount(this.library.getPhotoCount());
      if (this.libraryUI.getIsOpen()) {
        void this.libraryUI.refresh();
      }
    });
  }

  private bindInputs(): void {
    this.photoFileInput.addEventListener('change', async () => {
      if (this.photoFileInput.files && this.photoFileInput.files.length > 0) {
        await this.handleImportFiles(this.photoFileInput.files);
        this.photoFileInput.value = '';
      }
    });

    this.backupFileInput.addEventListener('change', async () => {
      const file = this.backupFileInput.files?.[0];
      if (!file) return;
      await this.handleImportBackup(file);
      this.backupFileInput.value = '';
    });

    // Pointer interaction on 3D canvas
    this.canvas.addEventListener('pointermove', (e) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (e.clientX / w) * 2 - 1;
      const ny = -(e.clientY / h) * 2 + 1;

      this.cubeManager.setPointerNormalized(nx, ny);
      this.memoryGallery.setPointerNormalized(nx, ny);

      if (this.libraryUI.getIsOpen()) {
        this.canvas.style.cursor = 'default';
        return;
      }

      if (this.mode === 'GALLERY' && this.pointerActive && this.dragCandidateTile) {
        const dist = Math.hypot(e.clientX - this.pointerDownX, e.clientY - this.pointerDownY);
        if (!this.isDraggingCard && dist > 6) {
          this.isDraggingCard = true;
          this.memoryGallery.startDrag(
            this.dragCandidateTile,
            e.clientX,
            e.clientY,
            this.sceneManager.camera
          );
          this.canvas.style.cursor = 'grabbing';
        }
        if (this.isDraggingCard) {
          this.memoryGallery.moveDrag(e.clientX, e.clientY, this.sceneManager.camera);
          return;
        }
      }

      if (this.mode === 'CUBE') {
        const hits = this.sceneManager.raycast(
          e.clientX,
          e.clientY,
          this.cubeManager.getInteractiveMeshes(),
          false
        );
        const hovered = hits.length > 0;
        this.cubeManager.setHovered(hovered);
        this.canvas.style.cursor = hovered ? 'pointer' : 'default';
      } else if (this.mode === 'GALLERY') {
        const hits = this.sceneManager.raycast(
          e.clientX,
          e.clientY,
          this.memoryGallery.getInteractiveMeshes(),
          false
        );
        const tile = hits.length > 0 ? this.memoryGallery.findTileByObject(hits[0].object) : null;
        this.memoryGallery.setHoveredTile(tile);
        this.canvas.style.cursor = tile ? 'pointer' : 'default';
      } else {
        this.canvas.style.cursor = 'default';
      }
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.libraryUI.getIsOpen()) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;

      this.pointerActive = true;
      this.isDraggingCard = false;
      this.pointerDownX = e.clientX;
      this.pointerDownY = e.clientY;

      if (this.mode === 'GALLERY') {
        const hits = this.sceneManager.raycast(
          e.clientX,
          e.clientY,
          this.memoryGallery.getInteractiveMeshes(),
          false
        );
        this.dragCandidateTile =
          hits.length > 0 ? this.memoryGallery.findTileByObject(hits[0].object) : null;
      } else {
        this.dragCandidateTile = null;
      }
    });

    const handlePointerUp = (e: PointerEvent) => {
      if (!this.pointerActive) return;
      const wasDragging = this.isDraggingCard;
      this.pointerActive = false;
      this.isDraggingCard = false;
      this.dragCandidateTile = null;

      if (wasDragging) {
        this.memoryGallery.endDrag();
        this.canvas.style.cursor = 'default';
        return;
      }

      if (this.libraryUI.getIsOpen()) return;

      const moveDist = Math.hypot(e.clientX - this.pointerDownX, e.clientY - this.pointerDownY);
      if (moveDist > 8) return;

      if (this.mode === 'CUBE') {
        const hits = this.sceneManager.raycast(
          e.clientX,
          e.clientY,
          this.cubeManager.getInteractiveMeshes(),
          false
        );
        if (hits.length > 0) {
          void this.handleExplodeCube();
        }
      } else if (this.mode === 'GALLERY') {
        const hits = this.sceneManager.raycast(
          e.clientX,
          e.clientY,
          this.memoryGallery.getInteractiveMeshes(),
          false
        );
        const tile = hits.length > 0 ? this.memoryGallery.findTileByObject(hits[0].object) : null;
        if (tile) {
          this.selectGalleryTile(tile);
        } else if (this.memoryGallery.getSelectedTile()) {
          this.notePanel.hide();
          this.memoryGallery.deselectTile(this.prefs.reducedMotion);
        }
      }
    };

    this.canvas.addEventListener('pointerup', handlePointerUp);
    this.canvas.addEventListener('pointercancel', handlePointerUp);

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.libraryUI.handleEscape()) return;
        if (this.mode === 'GALLERY' && this.memoryGallery.getSelectedTile()) {
          this.notePanel.hide();
          this.memoryGallery.deselectTile(this.prefs.reducedMotion);
        }
        return;
      }

      if (this.notePanel.isFocusedInInput() || this.libraryUI.isTypingInInput()) {
        return;
      }

      if (this.libraryUI.getIsOpen()) {
        if (e.key === 'ArrowLeft') this.libraryUI.handleArrowNavigation(-1);
        else if (e.key === 'ArrowRight') this.libraryUI.handleArrowNavigation(1);
        return;
      }

      if ((e.key === 'r' || e.key === 'R') && this.mode === 'GALLERY') {
        e.preventDefault();
        void this.handleResetToCube();
      } else if (e.key === 'ArrowLeft' && this.mode === 'GALLERY' && this.notePanel.isOpen()) {
        this.navigateGallerySelection(-1);
      } else if (e.key === 'ArrowRight' && this.mode === 'GALLERY' && this.notePanel.isOpen()) {
        this.navigateGallerySelection(1);
      }
    });
  }

  private bindDragAndDrop(): void {
    const hasFiles = (e: DragEvent): boolean =>
      Boolean(e.dataTransfer?.types && Array.from(e.dataTransfer.types).includes('Files'));

    window.addEventListener('dragenter', (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      this.dragDepth++;
      this.dropOverlay.classList.add('is-active');
      this.dropOverlay.setAttribute('aria-hidden', 'false');
    });

    window.addEventListener('dragover', (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'copy';
      }
    });

    window.addEventListener('dragleave', (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      this.dragDepth = Math.max(0, this.dragDepth - 1);
      if (this.dragDepth === 0) {
        this.dropOverlay.classList.remove('is-active');
        this.dropOverlay.setAttribute('aria-hidden', 'true');
      }
    });

    window.addEventListener('drop', (e) => {
      e.preventDefault();
      this.dragDepth = 0;
      this.dropOverlay.classList.remove('is-active');
      this.dropOverlay.setAttribute('aria-hidden', 'true');

      const files = e.dataTransfer?.files;
      if (files && files.length > 0) {
        void this.handleImportFiles(files);
      }
    });
  }

  private openPhotoPicker(): void {
    this.photoFileInput.value = '';
    this.photoFileInput.click();
  }

  private async handleExplodeCube(): Promise<void> {
    if (this.mode !== 'CUBE') return;
    if (this.library.getPhotoCount() === 0) {
      this.overlay.showToast('Add personal photos to release your memories.', 'info');
      this.openPhotoPicker();
      return;
    }

    this.mode = 'EXPLODING';
    this.cubeManager.setHovered(false);
    this.canvas.style.cursor = 'default';
    this.overlay.setMode(this.mode, this.library.getPhotoCount());

    await this.animationController.explodeCubeToGallery(this.prefs.reducedMotion);

    this.mode = 'GALLERY';
    this.overlay.setMode(this.mode, this.library.getPhotoCount());
  }

  private async handleResetToCube(): Promise<void> {
    if (this.mode !== 'GALLERY') return;

    await this.notePanel.flushSave();
    this.notePanel.hide();

    this.mode = 'RESETTING';
    this.canvas.style.cursor = 'default';
    this.overlay.setMode(this.mode, this.library.getPhotoCount());

    const newArrangement = await this.library.reshuffleCubeArrangement();
    await this.animationController.resetGalleryToCube(
      newArrangement,
      this.library,
      this.prefs.reducedMotion
    );

    this.mode = 'CUBE';
    this.overlay.setMode(this.mode, this.library.getPhotoCount());
  }

  private selectGalleryTile(tile: PhotoTile): void {
    if (!tile.photoId) return;
    const photo = this.library.getPhoto(tile.photoId);
    if (!photo) return;
    this.memoryGallery.selectTile(tile, this.sceneManager.camera, this.prefs.reducedMotion);
    this.notePanel.show(photo);
  }

  private navigateGallerySelection(direction: -1 | 1): void {
    const tiles = this.memoryGallery.getAllActiveTiles().filter((t) => Boolean(t.photoId));
    if (tiles.length === 0) return;

    const current = this.memoryGallery.getSelectedTile();
    if (!current) {
      this.selectGalleryTile(tiles[0]);
      return;
    }

    // Step to the next card carrying a different photoId when duplicates exist
    const startIdx = tiles.indexOf(current);
    const currentId = current.photoId;
    for (let step = 1; step <= tiles.length; step++) {
      const idx = (startIdx + direction * step + tiles.length * 2) % tiles.length;
      const candidate = tiles[idx];
      if (candidate.photoId !== currentId || step === tiles.length) {
        this.selectGalleryTile(candidate);
        return;
      }
    }
  }

  private async handleImportFiles(fileList: FileList | File[]): Promise<void> {
    this.overlay.setUploadProgress(true, 'IMPORTING PHOTOS...');
    try {
      const report = await this.importer.importFiles(fileList, (progress) => {
        if (progress.total > 1) {
          this.overlay.setUploadProgress(
            true,
            `IMPORTING ${Math.min(progress.completed + 1, progress.total)} / ${progress.total}`
          );
        }
      });

      if (report.added.length > 0) {
        if (this.mode === 'CUBE') {
          await this.cubeManager.syncWithLibrary();
        } else if (this.mode === 'GALLERY') {
          // If untouched starter tiles were retired on first personal upload, refresh cube tiles;
          // otherwise preserve the current gallery layout and add only the newly uploaded cards.
          const currentIds = new Set(this.library.getAllPhotos().map((p) => p.id));
          const hasRetiredTile = this.cubeManager.tiles.some(
            (t) => t.photoId !== null && !currentIds.has(t.photoId)
          );
          if (hasRetiredTile) {
            await this.cubeManager.syncWithLibrary();
          } else {
            await this.memoryGallery.addNewPhotoCards(report.added, this.prefs.reducedMotion);
          }
        }

        this.overlay.showToast(
          `Added ${report.added.length} ${report.added.length === 1 ? 'memory' : 'memories'}.`,
          'success'
        );
      }

      if (report.quotaError) {
        this.overlay.showToast(
          'Browser storage space is full. Delete some photos or export a backup.',
          'error'
        );
      } else if (report.rejected.length > 0) {
        const first = report.rejected[0];
        const msg =
          report.rejected.length === 1
            ? `${first.fileName}: ${first.reason}`
            : `${report.rejected.length} files skipped (${first.reason}).`;
        this.overlay.showToast(msg, 'error');
      }
    } catch {
      this.overlay.showToast('Unable to import selected files.', 'error');
    } finally {
      this.overlay.setUploadProgress(false);
    }
  }

  private async handleDeletePhotos(ids: string[]): Promise<void> {
    const selectedId = this.notePanel.getCurrentPhotoId();
    if (selectedId && ids.includes(selectedId)) {
      this.notePanel.hide();
      this.memoryGallery.deselectTile(this.prefs.reducedMotion);
    }

    await this.library.deletePhotos(ids);
    await this.cubeManager.syncWithLibrary();

    if (this.mode === 'GALLERY') {
      const idSet = new Set(ids);
      for (const tile of this.memoryGallery.getExtraTiles()) {
        if (tile.photoId && idSet.has(tile.photoId)) {
          tile.group.visible = false;
          tile.photoId = null;
        }
      }
      if (this.library.getPhotoCount() === 0) {
        await this.handleResetToCube();
      }
    }
  }

  private async handleDeleteAllPhotos(): Promise<void> {
    this.notePanel.hide();
    this.memoryGallery.deselectTile(true);
    await this.library.deleteAllPhotos();
    await this.cubeManager.syncWithLibrary();

    if (this.mode === 'GALLERY') {
      await this.handleResetToCube();
    }
    this.overlay.showToast('All memories cleared from local storage.', 'info');
  }

  private async handleExportBackup(): Promise<void> {
    if (this.library.getPhotoCount() === 0) {
      this.overlay.showToast('No memories to export yet.', 'info');
      return;
    }
    this.overlay.setUploadProgress(true, 'PREPARING BACKUP...');
    try {
      const blob = await this.importer.exportBackup();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `memory-cube-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      this.overlay.showToast('Backup exported.', 'success');
    } catch {
      this.overlay.showToast('Failed to export backup.', 'error');
    } finally {
      this.overlay.setUploadProgress(false);
    }
  }

  private async handleImportBackup(file: File): Promise<void> {
    this.overlay.setUploadProgress(true, 'RESTORING BACKUP...');
    try {
      const res = await this.importer.importBackup(file);
      if (res.restored > 0) {
        await this.cubeManager.syncWithLibrary();
        this.overlay.showToast(
          `Restored ${res.restored} ${res.restored === 1 ? 'memory' : 'memories'}.`,
          'success'
        );
      } else if (res.quotaError) {
        this.overlay.showToast('Storage space insufficient to restore backup.', 'error');
      } else {
        this.overlay.showToast('No new memories found in backup.', 'info');
      }
      if (this.libraryUI.getIsOpen()) {
        await this.libraryUI.refresh();
      }
    } catch {
      this.overlay.showToast('Invalid or corrupted backup file.', 'error');
    } finally {
      this.overlay.setUploadProgress(false);
    }
  }

  private toggleFullscreen(): void {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.().catch(() => { });
    } else {
      void document.exitFullscreen?.().catch(() => { });
    }
  }
}

const app = new MemoryCubeApp();
void app.start();
