import type { Metadata } from 'next';
import meta from '@/lib/config/metadata';
import personal from '@/lib/config/personal';
import { sectionCards } from './section-cards';

export const shareImageSize = { width: 1200, height: 630, type: 'image/jpeg' };

/** Gives a static page its own canonical URL and share card instead of inheriting the home page's. */
export function getPageMetadata(
  path: keyof typeof sectionCards,
  page: Metadata & { title: string; description: string },
): Metadata {
  const { title, description } = page;
  const image = {
    url: `/share/${sectionCards[path].id}`,
    alt: `${title} — ${personal.name}`,
    ...shareImageSize,
  };
  return {
    ...page,
    alternates: { canonical: path },
    openGraph: { ...meta.openGraph, type: 'website', url: path, title, description, images: [image] },
    twitter: { ...meta.twitter, card: 'summary_large_image', title, description, images: [image] },
  };
}
