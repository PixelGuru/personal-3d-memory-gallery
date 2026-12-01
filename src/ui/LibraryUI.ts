import { PhotoLibrary } from '../library/PhotoLibrary';
import type { MemoryPhoto } from '../types/memory';

export interface LibraryUICallbacks {
  onRequestAddPhotos: () => void;
  onDeletePhotos: (ids: string[]) => Promise<void>;
  onDeleteAllPhotos: () => Promise<void>;
  onSaveNote: (photoId: string, note: string) => Promise<void>;
  onExportBackup: () => Promise<void>;
  onRequestImportBackup: () => void;
  onOpenStateChange?: (isOpen: boolean) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export class LibraryUI {
  private readonly overlayEl: HTMLDivElement;
  private readonly searchInput: HTMLInputElement;
  private readonly gridEl: HTMLDivElement;
  private readonly countEl: HTMLSpanElement;
  private readonly storageEl: HTMLSpanElement;
  private readonly selectionBarEl: HTMLDivElement;
  private readonly selectedCountEl: HTMLSpanElement;
  private readonly selectToggleBtn: HTMLButtonElement;
  private readonly deleteAllBtn: HTMLButtonElement;

  // Lightweight photo preview modal
  private readonly previewEl: HTMLDivElement;
  private readonly previewImg: HTMLImageElement;
  private readonly previewTitle: HTMLSpanElement;
  private readonly previewMeta: HTMLSpanElement;
  private readonly previewNoteInput: HTMLTextAreaElement;
  private readonly previewSaveStatus: HTMLSpanElement;

  // Minimalist confirmation modal
  private readonly confirmEl: HTMLDivElement;
  private readonly confirmTitleEl: HTMLHeadingElement;
  private readonly confirmDescEl: HTMLParagraphElement;
  private readonly confirmAcceptBtn: HTMLButtonElement;

  private isOpen = false;
  private selectionMode = false;
  private selectedIds = new Set<string>();
  private searchQuery = '';
  private previewPhotoId: string | null = null;
  private previewObjectUrl: string | null = null;
  private previewNoteTimer: number | null = null;
  private pendingConfirmAction: (() => Promise<void>) | null = null;

  constructor(
    container: HTMLElement,
    private readonly library: PhotoLibrary,
    private readonly callbacks: LibraryUICallbacks
  ) {
    this.overlayEl = document.createElement('div');
    this.overlayEl.className = 'library-overlay';
    this.overlayEl.setAttribute('aria-hidden', 'true');
    this.overlayEl.setAttribute('role', 'dialog');
    this.overlayEl.setAttribute('aria-label', 'My Memories library');

    this.overlayEl.innerHTML = `
      <div class="library-backdrop"></div>
      <div class="library-panel">
        <header class="library-header">
          <div class="library-heading">
            <h2 class="library-title">MY MEMORIES</h2>
            <p class="library-subtitle">Your personal collection · Stored locally on your device</p>
          </div>
          <div class="library-header-actions">
            <button type="button" class="pill-btn primary lib-add-btn">+ ADD PHOTOS</button>
            <button type="button" class="icon-btn lib-close-btn" aria-label="Close library" title="Close (Esc)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </header>

        <div class="library-toolbar">
          <div class="library-search-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="search" class="library-search" placeholder="Search by filename..." aria-label="Search photos by filename" />
          </div>
          <div class="library-toolbar-actions">
            <button type="button" class="ghost-btn lib-select-toggle">SELECT</button>
            <button type="button" class="ghost-btn lib-export-btn" title="Export memories & notes backup">EXPORT</button>
            <button type="button" class="ghost-btn lib-import-btn" title="Restore memories from backup file">RESTORE</button>
            <button type="button" class="ghost-btn danger lib-delete-all-btn">CLEAR ALL</button>
          </div>
        </div>

        <div class="library-selection-bar" hidden>
          <span class="lib-selected-count">0 SELECTED</span>
          <div class="library-selection-actions">
            <button type="button" class="ghost-btn lib-select-all-btn">SELECT ALL</button>
            <button type="button" class="ghost-btn danger lib-delete-selected-btn">DELETE SELECTED</button>
          </div>
        </div>

        <div class="library-grid-scroll">
          <div class="library-grid"></div>
        </div>

        <footer class="library-footer">
          <span class="lib-total-count">0 PHOTOS</span>
          <span class="lib-storage-used">0 B USED</span>
        </footer>
      </div>

      <div class="preview-modal" aria-hidden="true">
        <div class="preview-backdrop"></div>
        <div class="preview-dialog">
          <div class="preview-media-wrap">
            <button type="button" class="icon-btn preview-nav prev" aria-label="Previous photo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <img class="preview-image" alt="" />
            <button type="button" class="icon-btn preview-nav next" aria-label="Next photo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
          <div class="preview-sidebar">
            <div class="preview-header">
              <div class="preview-title-wrap">
                <span class="preview-filename"></span>
                <span class="preview-meta"></span>
              </div>
              <button type="button" class="icon-btn preview-close-btn" aria-label="Close preview">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <label class="preview-note-label" for="preview-note-textarea">MEMORY NOTE</label>
            <textarea
              id="preview-note-textarea"
              class="preview-note-textarea"
              placeholder="Write something about this memory..."
              rows="6"
            ></textarea>
            <div class="preview-footer">
              <span class="preview-save-status"></span>
              <button type="button" class="ghost-btn danger preview-delete-btn">DELETE PHOTO</button>
            </div>
          </div>
        </div>
      </div>

      <div class="confirm-modal" aria-hidden="true">
        <div class="confirm-dialog">
          <h3 class="confirm-title"></h3>
          <p class="confirm-desc"></p>
          <div class="confirm-actions">
            <button type="button" class="ghost-btn confirm-cancel-btn">CANCEL</button>
            <button type="button" class="ghost-btn danger confirm-accept-btn">DELETE</button>
          </div>
        </div>
      </div>
    `;

    container.appendChild(this.overlayEl);

    this.searchInput = this.overlayEl.querySelector('.library-search')!;
    this.gridEl = this.overlayEl.querySelector('.library-grid')!;
    this.countEl = this.overlayEl.querySelector('.lib-total-count')!;
    this.storageEl = this.overlayEl.querySelector('.lib-storage-used')!;
    this.selectionBarEl = this.overlayEl.querySelector('.library-selection-bar')!;
    this.selectedCountEl = this.overlayEl.querySelector('.lib-selected-count')!;
    this.selectToggleBtn = this.overlayEl.querySelector('.lib-select-toggle')!;
    this.deleteAllBtn = this.overlayEl.querySelector('.lib-delete-all-btn')!;

    this.previewEl = this.overlayEl.querySelector('.preview-modal')!;
    this.previewImg = this.overlayEl.querySelector('.preview-image')!;
    this.previewTitle = this.overlayEl.querySelector('.preview-filename')!;
    this.previewMeta = this.overlayEl.querySelector('.preview-meta')!;
    this.previewNoteInput = this.overlayEl.querySelector('.preview-note-textarea')!;
    this.previewSaveStatus = this.overlayEl.querySelector('.preview-save-status')!;

    this.confirmEl = this.overlayEl.querySelector('.confirm-modal')!;
    this.confirmTitleEl = this.overlayEl.querySelector('.confirm-title')!;
    this.confirmDescEl = this.overlayEl.querySelector('.confirm-desc')!;
    this.confirmAcceptBtn = this.overlayEl.querySelector('.confirm-accept-btn')!;

    this.bindEvents();
  }

  private bindEvents(): void {
    this.overlayEl.querySelector('.library-backdrop')!.addEventListener('click', () => this.close());
    this.overlayEl.querySelector('.lib-close-btn')!.addEventListener('click', () => this.close());
    this.overlayEl.querySelector('.lib-add-btn')!.addEventListener('click', () => this.callbacks.onRequestAddPhotos());

    this.searchInput.addEventListener('input', () => {
      this.searchQuery = this.searchInput.value.trim().toLowerCase();
      this.renderGrid();
    });

    this.selectToggleBtn.addEventListener('click', () => {
      this.selectionMode = !this.selectionMode;
      if (!this.selectionMode) {
        this.selectedIds.clear();
      }
      this.updateSelectionBar();
      this.renderGrid();
    });

    this.overlayEl.querySelector('.lib-select-all-btn')!.addEventListener('click', () => {
      const visible = this.getFilteredPhotos();
      if (this.selectedIds.size === visible.length) {
        this.selectedIds.clear();
      } else {
        for (const p of visible) this.selectedIds.add(p.id);
      }
      this.updateSelectionBar();
      this.renderGrid();
    });

    this.overlayEl.querySelector('.lib-delete-selected-btn')!.addEventListener('click', () => {
      const ids = Array.from(this.selectedIds);
      if (ids.length === 0) return;
      this.openConfirm(
        `Delete ${ids.length} ${ids.length === 1 ? 'memory' : 'memories'}?`,
        'Selected photographs and their notes will be permanently removed from this device.',
        async () => {
          await this.callbacks.onDeletePhotos(ids);
          this.selectedIds.clear();
          this.selectionMode = false;
          this.updateSelectionBar();
          await this.refresh();
        }
      );
    });

    this.deleteAllBtn.addEventListener('click', () => {
      if (this.library.getPhotoCount() === 0) return;
      this.openConfirm(
        'Clear all memories?',
        'Every photograph and note in your local library will be permanently deleted.',
        async () => {
          await this.callbacks.onDeleteAllPhotos();
          this.selectedIds.clear();
          this.selectionMode = false;
          this.updateSelectionBar();
          await this.refresh();
        }
      );
    });

    this.overlayEl.querySelector('.lib-export-btn')!.addEventListener('click', () => {
      void this.callbacks.onExportBackup();
    });
    this.overlayEl.querySelector('.lib-import-btn')!.addEventListener('click', () => {
      this.callbacks.onRequestImportBackup();
    });

    // Preview events
    this.overlayEl.querySelector('.preview-backdrop')!.addEventListener('click', () => this.closePreview());
    this.overlayEl.querySelector('.preview-close-btn')!.addEventListener('click', () => this.closePreview());
    this.overlayEl.querySelector('.preview-nav.prev')!.addEventListener('click', () => this.navigatePreview(-1));
    this.overlayEl.querySelector('.preview-nav.next')!.addEventListener('click', () => this.navigatePreview(1));
    this.overlayEl.querySelector('.preview-delete-btn')!.addEventListener('click', () => {
      const id = this.previewPhotoId;
      if (!id) return;
      const photo = this.library.getPhoto(id);
      this.openConfirm(
        'Delete this memory?',
        `“${photo?.fileName ?? 'Photo'}” and its note will be permanently removed.`,
        async () => {
          this.closePreview();
          await this.callbacks.onDeletePhotos([id]);
          await this.refresh();
        }
      );
    });

    this.previewNoteInput.addEventListener('input', () => {
      const id = this.previewPhotoId;
      if (!id) return;
      this.previewSaveStatus.textContent = 'SAVING...';
      if (this.previewNoteTimer !== null) window.clearTimeout(this.previewNoteTimer);
      this.previewNoteTimer = window.setTimeout(async () => {
        await this.callbacks.onSaveNote(id, this.previewNoteInput.value);
        if (this.previewPhotoId === id) {
          this.previewSaveStatus.textContent = 'SAVED';
          this.renderGrid();
        }
      }, 300);
    });

    // Confirmation dialog events
    this.overlayEl.querySelector('.confirm-cancel-btn')!.addEventListener('click', () => this.closeConfirm());
    this.confirmAcceptBtn.addEventListener('click', async () => {
      const action = this.pendingConfirmAction;
      this.closeConfirm();
      if (action) await action();
    });
  }

  open(): void {
    if (this.isOpen) return;
    this.isOpen = true;
    this.overlayEl.classList.add('is-open');
    this.overlayEl.setAttribute('aria-hidden', 'false');
    this.callbacks.onOpenStateChange?.(true);
    void this.refresh();
  }

  close(): void {
    if (!this.isOpen) return;
    this.closeConfirm();
    this.closePreview();
    this.isOpen = false;
    this.overlayEl.classList.remove('is-open');
    this.overlayEl.setAttribute('aria-hidden', 'true');
    this.callbacks.onOpenStateChange?.(false);
  }

  getIsOpen(): boolean {
    return this.isOpen;
  }

  hasActiveModal(): boolean {
    return this.confirmEl.classList.contains('is-open') || this.previewEl.classList.contains('is-open');
  }

  handleEscape(): boolean {
    if (this.confirmEl.classList.contains('is-open')) {
      this.closeConfirm();
      return true;
    }
    if (this.previewEl.classList.contains('is-open')) {
      this.closePreview();
      return true;
    }
    if (this.isOpen) {
      this.close();
      return true;
    }
    return false;
  }

  handleArrowNavigation(direction: -1 | 1): boolean {
    if (!this.previewEl.classList.contains('is-open')) return false;
    if (document.activeElement === this.previewNoteInput) return false;
    this.navigatePreview(direction);
    return true;
  }

  isTypingInInput(): boolean {
    return (
      document.activeElement === this.searchInput ||
      document.activeElement === this.previewNoteInput
    );
  }

  async refresh(): Promise<void> {
    if (!this.isOpen) return;
    this.renderGrid();
    const stats = await this.library.getStorageStats();
    this.countEl.textContent = `${stats.photoCount} ${stats.photoCount === 1 ? 'PHOTO' : 'PHOTOS'}`;
    this.storageEl.textContent = `${formatBytes(stats.totalBytes)} USED`;
    this.deleteAllBtn.disabled = stats.photoCount === 0;
  }

  private getFilteredPhotos(): MemoryPhoto[] {
    const all = this.library.getAllPhotos();
    if (!this.searchQuery) return all;
    return all.filter((p) => p.fileName.toLowerCase().includes(this.searchQuery));
  }

  private updateSelectionBar(): void {
    this.selectToggleBtn.classList.toggle('is-active', this.selectionMode);
    this.selectToggleBtn.textContent = this.selectionMode ? 'DONE' : 'SELECT';
    this.selectionBarEl.hidden = !this.selectionMode;
    this.selectedCountEl.textContent = `${this.selectedIds.size} SELECTED`;
  }

  private renderGrid(): void {
    const photos = this.getFilteredPhotos();
    this.gridEl.innerHTML = '';

    if (photos.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'library-empty';
      empty.innerHTML = this.searchQuery
        ? `<p>No memories match “${this.escapeHtml(this.searchQuery)}”.</p>`
        : `<p>Your collection is empty.</p><span>Add personal photographs to build your 3D Rubik cube.</span>`;
      this.gridEl.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const photo of photos) {
      const card = document.createElement('div');
      card.className = 'library-card';
      const isSelected = this.selectedIds.has(photo.id);
      if (isSelected) card.classList.add('is-selected');
      if (this.selectionMode) card.classList.add('is-selecting');

      const thumbUrl = this.library.getThumbnailUrl(photo.id) ?? '';
      const hasNote = photo.note.trim().length > 0;

      card.innerHTML = `
        <div class="library-thumb-wrap">
          <img class="library-thumb" src="${thumbUrl}" alt="${this.escapeHtml(photo.fileName)}" loading="lazy" />
          ${hasNote ? '<span class="library-note-badge" title="Has memory note">NOTE</span>' : ''}
          <button type="button" class="library-card-check ${isSelected ? 'is-checked' : ''}" aria-label="Select photo"></button>
          <button type="button" class="library-card-delete" aria-label="Delete ${this.escapeHtml(photo.fileName)}" title="Delete photo">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
          </button>
        </div>
        <div class="library-card-meta">
          <span class="library-card-name" title="${this.escapeHtml(photo.fileName)}">${this.escapeHtml(photo.fileName)}</span>
        </div>
      `;

      const thumbWrap = card.querySelector('.library-thumb-wrap')!;
      const deleteBtn = card.querySelector('.library-card-delete')!;
      const checkBtn = card.querySelector('.library-card-check')!;

      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openConfirm(
          'Delete this memory?',
          `“${photo.fileName}” and its note will be permanently removed.`,
          async () => {
            this.selectedIds.delete(photo.id);
            await this.callbacks.onDeletePhotos([photo.id]);
            await this.refresh();
          }
        );
      });

      checkBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.togglePhotoSelection(photo.id);
      });

      thumbWrap.addEventListener('click', () => {
        if (this.selectionMode) {
          this.togglePhotoSelection(photo.id);
        } else {
          this.openPreview(photo.id);
        }
      });

      fragment.appendChild(card);
    }

    this.gridEl.appendChild(fragment);
  }

  private togglePhotoSelection(id: string): void {
    if (this.selectedIds.has(id)) {
      this.selectedIds.delete(id);
    } else {
      this.selectedIds.add(id);
    }
    this.updateSelectionBar();
    this.renderGrid();
  }

  private openPreview(photoId: string): void {
    const photo = this.library.getPhoto(photoId);
    if (!photo) return;

    this.revokePreviewUrl();
    const url = this.library.createFullPreviewUrl(photoId);
    if (!url) return;

    this.previewPhotoId = photoId;
    this.previewObjectUrl = url;
    this.previewImg.src = url;
    this.previewImg.alt = photo.fileName;
    this.previewTitle.textContent = photo.fileName;
    const dims =
      photo.metadata.width && photo.metadata.height
        ? `${photo.metadata.width}×${photo.metadata.height} · `
        : '';
    this.previewMeta.textContent = `${dims}${formatBytes(photo.metadata.size)}`;
    this.previewNoteInput.value = photo.note;
    this.previewSaveStatus.textContent = photo.note.length > 0 ? 'SAVED' : '';

    this.previewEl.classList.add('is-open');
    this.previewEl.setAttribute('aria-hidden', 'false');
  }

  private closePreview(): void {
    if (this.previewNoteTimer !== null) {
      window.clearTimeout(this.previewNoteTimer);
      this.previewNoteTimer = null;
      if (this.previewPhotoId) {
        void this.callbacks.onSaveNote(this.previewPhotoId, this.previewNoteInput.value);
      }
    }
    this.previewPhotoId = null;
    this.previewEl.classList.remove('is-open');
    this.previewEl.setAttribute('aria-hidden', 'true');
    this.previewImg.removeAttribute('src');
    this.revokePreviewUrl();
  }

  private navigatePreview(direction: -1 | 1): void {
    if (!this.previewPhotoId) return;
    const list = this.getFilteredPhotos();
    if (list.length <= 1) return;
    const idx = list.findIndex((p) => p.id === this.previewPhotoId);
    if (idx === -1) return;
    const nextIdx = (idx + direction + list.length) % list.length;
    this.openPreview(list[nextIdx].id);
  }

  private revokePreviewUrl(): void {
    if (this.previewObjectUrl) {
      URL.revokeObjectURL(this.previewObjectUrl);
      this.previewObjectUrl = null;
    }
  }

  private openConfirm(title: string, desc: string, onConfirm: () => Promise<void>): void {
    this.confirmTitleEl.textContent = title;
    this.confirmDescEl.textContent = desc;
    this.pendingConfirmAction = onConfirm;
    this.confirmEl.classList.add('is-open');
    this.confirmEl.setAttribute('aria-hidden', 'false');
  }

  private closeConfirm(): void {
    this.pendingConfirmAction = null;
    this.confirmEl.classList.remove('is-open');
    this.confirmEl.setAttribute('aria-hidden', 'true');
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
