import type { MemoryPhoto } from '../types/memory';

export interface NotePanelCallbacks {
  onSaveNote: (photoId: string, note: string) => Promise<void>;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export class NotePanel {
  private readonly panelEl: HTMLElement;
  private readonly fileNameEl: HTMLSpanElement;
  private readonly statusEl: HTMLSpanElement;
  private readonly textarea: HTMLTextAreaElement;
  private readonly closeBtn: HTMLButtonElement;
  private readonly prevBtn: HTMLButtonElement;
  private readonly nextBtn: HTMLButtonElement;

  private currentPhotoId: string | null = null;
  private debounceTimer: number | null = null;
  private lastSavedValue = '';
  private isSaving = false;

  constructor(
    container: HTMLElement,
    private readonly callbacks: NotePanelCallbacks
  ) {
    this.panelEl = document.createElement('aside');
    this.panelEl.className = 'note-panel';
    this.panelEl.setAttribute('aria-label', 'Memory note');
    this.panelEl.setAttribute('aria-hidden', 'true');

    this.panelEl.innerHTML = `
      <div class="note-panel-header">
        <div class="note-panel-title-group">
          <span class="note-panel-label">MEMORY NOTE</span>
          <span class="note-panel-filename"></span>
        </div>
        <div class="note-panel-actions">
          <button type="button" class="icon-btn note-prev-btn" aria-label="Previous memory" title="Previous memory">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button type="button" class="icon-btn note-next-btn" aria-label="Next memory" title="Next memory">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          <button type="button" class="icon-btn note-close-btn" aria-label="Close note" title="Close (Esc)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
      <textarea
        class="note-textarea"
        placeholder="Write something about this memory..."
        rows="6"
        spellcheck="true"
      ></textarea>
      <div class="note-panel-footer">
        <span class="note-privacy-hint">Saved locally on this device</span>
        <span class="note-save-status"></span>
      </div>
    `;

    container.appendChild(this.panelEl);

    this.fileNameEl = this.panelEl.querySelector('.note-panel-filename')!;
    this.statusEl = this.panelEl.querySelector('.note-save-status')!;
    this.textarea = this.panelEl.querySelector('.note-textarea')!;
    this.closeBtn = this.panelEl.querySelector('.note-close-btn')!;
    this.prevBtn = this.panelEl.querySelector('.note-prev-btn')!;
    this.nextBtn = this.panelEl.querySelector('.note-next-btn')!;

    this.bindEvents();
  }

  private bindEvents(): void {
    this.textarea.addEventListener('input', () => {
      if (!this.currentPhotoId) return;
      this.statusEl.textContent = 'SAVING...';
      this.statusEl.classList.add('is-visible');

      if (this.debounceTimer !== null) {
        window.clearTimeout(this.debounceTimer);
      }
      this.debounceTimer = window.setTimeout(() => {
        void this.flushSave();
      }, 320);
    });

    this.textarea.addEventListener('blur', () => {
      void this.flushSave();
    });

    this.closeBtn.addEventListener('click', () => {
      void this.flushSave();
      this.callbacks.onClose();
    });

    this.prevBtn.addEventListener('click', () => {
      void this.flushSave();
      this.callbacks.onNavigate(-1);
    });

    this.nextBtn.addEventListener('click', () => {
      void this.flushSave();
      this.callbacks.onNavigate(1);
    });
  }

  show(photo: MemoryPhoto): void {
    if (this.currentPhotoId && this.currentPhotoId !== photo.id) {
      void this.flushSave();
    }
    this.currentPhotoId = photo.id;
    this.fileNameEl.textContent = photo.fileName;
    this.fileNameEl.title = photo.fileName;
    this.textarea.value = photo.note;
    this.lastSavedValue = photo.note;
    this.statusEl.textContent = photo.note.length > 0 ? 'SAVED' : '';
    this.statusEl.classList.toggle('is-visible', photo.note.length > 0);

    this.panelEl.classList.add('is-open');
    this.panelEl.setAttribute('aria-hidden', 'false');
  }

  hide(): void {
    void this.flushSave();
    this.currentPhotoId = null;
    this.panelEl.classList.remove('is-open');
    this.panelEl.setAttribute('aria-hidden', 'true');
  }

  isOpen(): boolean {
    return this.currentPhotoId !== null;
  }

  getCurrentPhotoId(): string | null {
    return this.currentPhotoId;
  }

  isFocusedInInput(): boolean {
    return document.activeElement === this.textarea;
  }

  async flushSave(): Promise<void> {
    if (this.debounceTimer !== null) {
      window.clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    const photoId = this.currentPhotoId;
    if (!photoId || this.isSaving) return;

    const value = this.textarea.value;
    if (value === this.lastSavedValue) return;

    this.isSaving = true;
    try {
      await this.callbacks.onSaveNote(photoId, value);
      if (this.currentPhotoId === photoId) {
        this.lastSavedValue = value;
        this.statusEl.textContent = 'SAVED';
        this.statusEl.classList.add('is-visible');
      }
    } finally {
      this.isSaving = false;
    }
  }
}
