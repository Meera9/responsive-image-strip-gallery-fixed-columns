'use client';

import {
  useEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
} from 'react';
import {
  ImageStripGallery,
  type GalleryImage,
  type ImageStripGalleryOptions,
} from '../core/ImageStripGallery';

export type ResponsiveImageStripGalleryProps = {
  images: GalleryImage[];
  gap?: number;
  sideGap?: number;
  rowHeight?: number;
  breakpoint?: number;
  columns?: ImageStripGalleryOptions['columns'];
  animate?: boolean;
  animationDelay?: number;
  rowRevealDelay?: number;
  onImageClick?: ImageStripGalleryOptions['onImageClick'];
  className?: string;
  style?: CSSProperties;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

/**
 * Client-only React / Next.js gallery.
 * Safe with SSR: layout runs in useEffect after mount.
 */
export function ResponsiveImageStripGallery({
  images,
  gap,
  sideGap,
  rowHeight,
  breakpoint,
  columns,
  animate,
  animationDelay,
  rowRevealDelay,
  onImageClick,
  className,
  style,
  ...rest
}: ResponsiveImageStripGalleryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<ImageStripGallery | null>(null);
  const onImageClickRef = useRef(onImageClick);
  onImageClickRef.current = onImageClick;

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current || !images?.length) {
      return;
    }

    const options: ImageStripGalleryOptions = {
      images,
      gap,
      sideGap,
      rowHeight,
      breakpoint,
      columns,
      animate,
      animationDelay,
      rowRevealDelay,
      onImageClick: (image, index) => onImageClickRef.current?.(image, index),
    };

    if (!galleryRef.current) {
      galleryRef.current = new ImageStripGallery(ref.current, options);
    } else {
      galleryRef.current.update(options);
    }

    return () => {
      galleryRef.current?.destroy();
      galleryRef.current = null;
    };
  }, [
    images,
    gap,
    sideGap,
    rowHeight,
    breakpoint,
    columns,
    animate,
    animationDelay,
    rowRevealDelay,
  ]);

  return (
    <div
      ref={ref}
      className={className}
      style={style}
      data-risg-react=""
      {...rest}
    />
  );
}

export default ResponsiveImageStripGallery;
export type { GalleryImage, ImageStripGalleryOptions };
