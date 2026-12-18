import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { notFound } from 'next/navigation';
import { getArticle, getArticleSlugs } from '@/lib/articles/parser';
import { getImageMime } from '@/lib/seo/og-image';

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Keep old share URLs working without printing another title over the cover.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(await getArticleSlugs()).includes(slug)) notFound();
  const { frontmatter } = await getArticle({ slug });
  const image = frontmatter.image.startsWith('/') ? frontmatter.image : '/card.png';
  const file = path.join(process.cwd(), 'public', path.posix.normalize(image));
  const bytes = await readFile(file);
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': getImageMime(image) } });
}
