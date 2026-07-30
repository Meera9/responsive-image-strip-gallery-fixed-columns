export type GalleryImage = {
  src: string;
  alt?: string;
  /** Optional "widthxheight" string, e.g. "1600x900" */
  dimensions?: string;
};

export type GalleryColumns = {
  desktop?: number;
  mobile?: number;
};

export type ImageStripGalleryOptions = {
  images: GalleryImage[];
  /** Gap between images in px. Default: 12 */
  gap?: number;
  /** Side padding in px. Defaults to `gap`. */
  sideGap?: number;
  /** Last-row height fallback in px. Default: 250 */
  rowHeight?: number;
  /** Viewport width (px) at which mobile columns apply. Default: 768 */
  breakpoint?: number;
  columns?: GalleryColumns;
  /** Fade-in rows sequentially. Default: true */
  animate?: boolean;
  /** Delay before animation starts (ms). Default: 500 */
  animationDelay?: number;
  /** Delay between row reveals (ms). Default: 1000 */
  rowRevealDelay?: number;
  /** Extra class on the root element */
  className?: string;
  /** Called when an image is clicked */
  onImageClick?: (image: GalleryImage, index: number) => void;
};

export type ImageStripGalleryPublicOptions = Omit<
  ImageStripGalleryOptions,
  'images'
>;

const DEFAULTS = {
  gap: 12,
  rowHeight: 250,
  breakpoint: 768,
  columns: { desktop: 6, mobile: 2 },
  animate: true,
  animationDelay: 500,
  rowRevealDelay: 1000,
} as const;

function parseRatio(img: HTMLImageElement, dimensions?: string): number {
  const raw = dimensions || img.dataset.imageDimensions;
  if (raw) {
    const [w, h] = raw.split('x').map((n) => parseInt(n, 10));
    if (w > 0 && h > 0) return w / h;
  }
  if (img.naturalWidth > 0 && img.naturalHeight > 0) {
    return img.naturalWidth / img.naturalHeight;
  }
  return 1;
}

function waitForImages(images: HTMLImageElement[]): Promise<void> {
  return Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        }),
    ),
  ).then(() => undefined);
}

/**
 * Framework-agnostic fixed-column strip gallery.
 * Mounts into any DOM element — use from vanilla JS, React, Vue, or Angular.
 */
export class ImageStripGallery {
  private root: HTMLElement;
  private options: Required<
    Pick<
      ImageStripGalleryOptions,
      | 'gap'
      | 'rowHeight'
      | 'breakpoint'
      | 'animate'
      | 'animationDelay'
      | 'rowRevealDelay'
    >
  > & {
    images: GalleryImage[];
    sideGap: number;
    columns: { desktop: number; mobile: number };
    className: string;
    onImageClick?: (image: GalleryImage, index: number) => void;
  };

  private container: HTMLElement | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private animationTimer: ReturnType<typeof setTimeout> | null = null;
  private rowTimers: Array<ReturnType<typeof setTimeout>> = [];
  private destroyed = false;
  private onResize = () => this.scheduleLayout(true);

  constructor(root: HTMLElement, options: ImageStripGalleryOptions) {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      throw new Error(
        'ImageStripGallery only runs in the browser. Mount it after hydration (useEffect, onMount, ngAfterViewInit, etc.).',
      );
    }
    if (!root) {
      throw new Error('ImageStripGallery: root element is required');
    }
    if (!options?.images?.length) {
      throw new Error('ImageStripGallery: options.images must be a non-empty array');
    }

    this.root = root;
    this.options = {
      images: options.images,
      gap: options.gap ?? DEFAULTS.gap,
      sideGap: options.sideGap ?? options.gap ?? DEFAULTS.gap,
      rowHeight: options.rowHeight ?? DEFAULTS.rowHeight,
      breakpoint: options.breakpoint ?? DEFAULTS.breakpoint,
      columns: {
        desktop: options.columns?.desktop ?? DEFAULTS.columns.desktop,
        mobile: options.columns?.mobile ?? DEFAULTS.columns.mobile,
      },
      animate: options.animate ?? DEFAULTS.animate,
      animationDelay: options.animationDelay ?? DEFAULTS.animationDelay,
      rowRevealDelay: options.rowRevealDelay ?? DEFAULTS.rowRevealDelay,
      className: options.className ?? '',
      onImageClick: options.onImageClick,
    };

    this.mount();
  }

  /** Replace images and re-render */
  setImages(images: GalleryImage[]): void {
    this.options.images = images;
    this.mount();
  }

  /** Update options (keeps current images unless `images` is passed) */
  update(options: Partial<ImageStripGalleryOptions>): void {
    if (options.images) this.options.images = options.images;
    if (options.gap != null) this.options.gap = options.gap;
    if (options.sideGap != null) this.options.sideGap = options.sideGap;
    else if (options.gap != null) this.options.sideGap = options.gap;
    if (options.rowHeight != null) this.options.rowHeight = options.rowHeight;
    if (options.breakpoint != null) this.options.breakpoint = options.breakpoint;
    if (options.columns) {
      this.options.columns = {
        desktop: options.columns.desktop ?? this.options.columns.desktop,
        mobile: options.columns.mobile ?? this.options.columns.mobile,
      };
    }
    if (options.animate != null) this.options.animate = options.animate;
    if (options.animationDelay != null) {
      this.options.animationDelay = options.animationDelay;
    }
    if (options.rowRevealDelay != null) {
      this.options.rowRevealDelay = options.rowRevealDelay;
    }
    if (options.className != null) this.options.className = options.className;
    if (options.onImageClick !== undefined) {
      this.options.onImageClick = options.onImageClick;
    }
    this.mount();
  }

  /** Tear down listeners and DOM created by the gallery */
  destroy(): void {
    this.destroyed = true;
    this.clearTimers();
    window.removeEventListener('resize', this.onResize);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.root.innerHTML = '';
    this.root.classList.remove('risg-root');
    this.container = null;
  }

  private mount(): void {
    this.clearTimers();
    this.destroyed = false;

    this.root.classList.add('risg-root');
    if (this.options.className) {
      this.options.className
        .split(/\s+/)
        .filter(Boolean)
        .forEach((c) => this.root.classList.add(c));
    }

    this.root.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'risg-container gallery-container';
    this.container = container;

    this.options.images.forEach((image, index) => {
      const figure = document.createElement('figure');
      figure.className = 'risg-item gallery-strips-item';

      const img = document.createElement('img');
      img.src = image.src;
      img.alt = image.alt ?? '';
      img.loading = 'lazy';
      if (image.dimensions) {
        img.dataset.imageDimensions = image.dimensions;
      }
      img.addEventListener('click', () => {
        this.options.onImageClick?.(image, index);
      });

      figure.appendChild(img);
      container.appendChild(figure);
    });

    this.root.appendChild(container);

    window.removeEventListener('resize', this.onResize);
    window.addEventListener('resize', this.onResize);

    this.resizeObserver?.disconnect();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.scheduleLayout(false));
      this.resizeObserver.observe(this.root);
    }

    const imgs = Array.from(container.querySelectorAll('img'));
    waitForImages(imgs).then(() => {
      if (this.destroyed) return;
      this.layout(this.options.animate);
    });
  }

  private scheduleLayout(animate: boolean): void {
    this.clearTimers();
    this.animationTimer = setTimeout(() => {
      this.layout(animate && this.options.animate);
    }, 100);
  }

  private clearTimers(): void {
    if (this.animationTimer) {
      clearTimeout(this.animationTimer);
      this.animationTimer = null;
    }
    this.rowTimers.forEach(clearTimeout);
    this.rowTimers = [];
  }

  private imagesPerRow(): number {
    return window.innerWidth <= this.options.breakpoint
      ? this.options.columns.mobile
      : this.options.columns.desktop;
  }

  private layout(animate: boolean): void {
    if (!this.container || this.destroyed) return;

    const items = Array.from(
      this.container.querySelectorAll<HTMLElement>('.risg-item'),
    );
    if (!items.length) return;

    const { gap, sideGap, rowHeight } = this.options;
    const containerWidth = this.root.clientWidth || this.container.clientWidth;
    const perRow = this.imagesPerRow();
    let yOffset = 0;

    for (let i = 0; i < items.length; i += perRow) {
      const rowItems = items.slice(i, i + perRow);
      const ratios = rowItems.map((item) => {
        const img = item.querySelector('img') as HTMLImageElement;
        const dimensions = img.dataset.imageDimensions;
        return parseRatio(img, dimensions);
      });

      const totalRatio = ratios.reduce((a, b) => a + b, 0);
      const targetRowWidth =
        containerWidth - gap * (rowItems.length - 1) - 2 * sideGap;
      const isLastRow =
        i + perRow >= items.length && rowItems.length < perRow;
      const rowHeightScaled = isLastRow ? rowHeight : targetRowWidth / totalRatio;

      let xOffset = sideGap;
      rowItems.forEach((item, idx) => {
        const w = rowHeightScaled * ratios[idx];
        const h = rowHeightScaled;
        item.style.width = `${w}px`;
        item.style.height = `${h}px`;
        item.style.transform = `translate(${xOffset}px, ${yOffset}px)`;

        const img = item.querySelector('img') as HTMLImageElement;
        img.style.width = '100%';
        img.style.height = '100%';
        if (animate) {
          img.style.opacity = '0';
        } else {
          img.style.opacity = '1';
          img.style.transition = '';
        }

        xOffset += w + gap;
      });

      yOffset += rowHeightScaled + gap;
    }

    this.root.style.height = `${yOffset}px`;
    this.root.style.position = 'relative';

    if (animate) {
      this.animationTimer = setTimeout(() => {
        this.showRowsSequentially(items.length, perRow);
      }, this.options.animationDelay);
    }
  }

  private showRowsSequentially(totalImages: number, perRow: number): void {
    const images = Array.from(
      this.root.querySelectorAll<HTMLImageElement>('.risg-item img'),
    );
    const totalRows = Math.ceil(totalImages / perRow);
    let row = 0;

    const showNextRow = () => {
      if (this.destroyed || row >= totalRows) return;

      const start = row * perRow;
      const end = start + perRow;
      images.slice(start, end).forEach((img) => {
        img.style.transition = 'opacity 1s ease';
        img.style.opacity = '1';
      });

      row += 1;
      const timer = setTimeout(showNextRow, this.options.rowRevealDelay);
      this.rowTimers.push(timer);
    };

    showNextRow();
  }
}

export default ImageStripGallery;
