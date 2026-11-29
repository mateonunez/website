import NextImage from 'next/image';
import type { ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  preserveAspectRatio?: boolean;
}

export function Image({
  src,
  alt,
  className,
  width,
  height,
  sizes,
  priority = false,
  preserveAspectRatio = false,
  ...props
}: ImageProps) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-lg my-2',
        !src.startsWith('http') && 'max-w-dvw',
        !preserveAspectRatio && 'aspect-video',
      )}
    >
      <NextImage
        src={src}
        alt={alt}
        width={width || 1200}
        height={height || 630}
        className={cn(preserveAspectRatio ? 'h-auto' : 'object-cover', className)}
        sizes={sizes || '(max-width: 640px) 100vw, (max-width: 1024px) 90vw, (max-width: 1280px) 80vw, 1200px'}
        loading={priority ? 'eager' : 'lazy'}
        priority={priority}
        {...props}
      />
    </div>
  );
}
