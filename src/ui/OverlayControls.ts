import type { AppMode } from '../types/memory';

export interface OverlayCallbacks {
  onOpenLibrary: () => void;
  onResetCube: () => void;
  onToggleAudio: () => boolean;
  onToggleReducedMotion: () => boolean;
  onToggleFullscreen: () => void;
}

export class OverlayControls {
  private readonly hudEl: HTMLDivElement;
  private readonly cubePromptEl: HTMLDivElement;
  private readonly resetBtn: HTMLButtonElement;
  private readonly libraryBtn: HTMLButtonElement;
  private readonly audioBtn: HTMLButtonElement;
  private readonly motionBtn: HTMLButtonElement;
  private readonly fullscreenBtn: HTMLButtonElement;
  private readonly uploadBannerEl: HTMLDivElement;
  private readonly uploadTextEl: HTMLSpanElement;

  constructor(
    hudContainer: HTMLElement,
    private readonly toastContainer: HTMLElement,
    private readonly callbacks: OverlayCallbacks
  ) {
    this.hudEl = document.createElement('div');
    this.hudEl.className = 'hud-layer';

    this.hudEl.innerHTML = `
      <div class="hud-top-left">
        <button type="button" class="pill-btn reset-btn" hidden title="Rebuild & shuffle cube (R)">
          <span class="reset-icon">↻</span>
          <span>RESET</span>
        </button>
      </div>

      <div class="hud-top-right">
        <button type="button" class="icon-pill hud-motion-btn" title="Toggle reduced motion" aria-label="Toggle reduced motion">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M9 12h6"/></svg>
        </button>
        <button type="button" class="icon-pill hud-audio-btn" title="Music (Off)" aria-label="Toggle music">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>
        </button>
        <button type="button" class="icon-pill hud-fullscreen-btn" title="Fullscreen" aria-label="Toggle fullscreen">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>
        </button>
        <button type="button" class="pill-btn hud-library-btn" aria-label="Open My Memories library">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          <span>MY MEMORIES</span>
        </button>
      </div>

      <div class="hud-bottom-center">
        <div class="cube-prompt">CLICK TO RELEASE MEMORIES</div>
      </div>

      <div class="upload-progress-pill" hidden>
        <span class="upload-spinner"></span>
        <span class="upload-progress-text">IMPORTING PHOTOS...</span>
      </div>
    `;

    hudContainer.appendChild(this.hudEl);

    this.cubePromptEl = this.hudEl.querySelector('.cube-prompt')!;
    this.resetBtn = this.hudEl.querySelector('.reset-btn')!;
    this.libraryBtn = this.hudEl.querySelector('.hud-library-btn')!;
    this.audioBtn = this.hudEl.querySelector('.hud-audio-btn')!;
    this.motionBtn = this.hudEl.querySelector('.hud-motion-btn')!;
    this.fullscreenBtn = this.hudEl.querySelector('.hud-fullscreen-btn')!;
    this.uploadBannerEl = this.hudEl.querySelector('.upload-progress-pill')!;
    this.uploadTextEl = this.hudEl.querySelector('.upload-progress-text')!;

    this.bindEvents();
  }

  private bindEvents(): void {
    this.libraryBtn.addEventListener('click', () => this.callbacks.onOpenLibrary());
    this.resetBtn.addEventListener('click', () => this.callbacks.onResetCube());
    this.fullscreenBtn.addEventListener('click', () => this.callbacks.onToggleFullscreen());

    this.audioBtn.addEventListener('click', () => {
      const enabled = this.callbacks.onToggleAudio();
      this.setAudioActive(enabled);
    });

    this.motionBtn.addEventListener('click', () => {
      const reduced = this.callbacks.onToggleReducedMotion();
      this.setReducedMotionActive(reduced);
    });
  }

  setMode(mode: AppMode, photoCount: number): void {
    const isTransitioning = mode === 'EXPLODING' || mode === 'RESETTING';
    this.hudEl.classList.toggle('is-transitioning', isTransitioning);

    this.cubePromptEl.hidden = mode !== 'CUBE';
    this.resetBtn.hidden = mode !== 'GALLERY';
    this.updatePhotoCount(photoCount);
  }

  updatePhotoCount(count: number): void {
    this.cubePromptEl.textContent =
      count === 0 ? 'DROP OR OPEN MY MEMORIES TO ADD PHOTOS' : 'CLICK TO RELEASE MEMORIES';
  }

  setAudioActive(active: boolean): void {
    this.audioBtn.classList.toggle('is-active', active);
    this.audioBtn.title = active ? 'Music (On)' : 'Music (Off)';
    this.audioBtn.innerHTML = active
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 010 7.07"/><path d="M19.07 4.93a10 10 0 010 14.14"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';
  }

  setReducedMotionActive(reduced: boolean): void {
    this.motionBtn.classList.toggle('is-active', reduced);
    this.motionBtn.title = reduced ? 'Reduced motion (On)' : 'Reduced motion (Off)';
  }

  setUploadProgress(active: boolean, text = 'IMPORTING PHOTOS...'): void {
    this.uploadBannerEl.hidden = !active;
    this.uploadTextEl.textContent = text;
  }

  showToast(message: string, variant: 'info' | 'error' | 'success' = 'info'): void {
    const toast = document.createElement('div');
    toast.className = `toast toast-${variant}`;
    toast.textContent = message;
    this.toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });

    window.setTimeout(() => {
      toast.classList.remove('is-visible');
      window.setTimeout(() => toast.remove(), 350);
    }, 3800);
  }
}
