import type { Metadata } from 'next';
import type { JSX } from 'react';
import { ArticleAnalytics } from '@/components/mate/article-analytics';
import { ArticleLayout } from '@/components/mate/article-layout';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import { JsonLdScript } from '@/components/seo/json-ld-script';
import { getArticle, getArticleSlugs, getRelatedArticles } from '@/lib/articles/parser';
import config from '@/lib/config';
import { getArticleSeries, getSeriesOrder } from '@/lib/config/article-series';
import meta from '@/lib/config/metadata';
import { getBlogPostingSchema } from '@/lib/seo/json-ld';
import { getOgImageMeta, toOgLocale } from '@/lib/seo/og-image';

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }): Promise<JSX.Element> {
  const { slug } = await params;
  const { content, frontmatter } = await getArticle({ slug });
  const relatedArticles = await getRelatedArticles(frontmatter);

  const seriesData = getArticleSeries(slug);
  const seriesOrder = getSeriesOrder(slug, seriesData);
  const series = seriesData && seriesOrder ? { seriesData, currentOrder: seriesOrder } : undefined;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Writing', href: '/blog' },
          { name: frontmatter.title, href: `/blog/${slug}` },
        ]}
      />
      <JsonLdScript data={getBlogPostingSchema(frontmatter)} />
      <ArticleAnalytics title={frontmatter.title} />
      <ArticleLayout article={frontmatter} relatedArticles={relatedArticles} series={series}>
        {content}
      </ArticleLayout>
    </>
  );
}

// Unknown slugs 404 instead of throwing on a missing MDX file.
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { frontmatter } = await getArticle({ slug });
  const baseUrl = new URL(config.baseUrl);
  const imagePath = frontmatter.image.startsWith('/') ? frontmatter.image : `/${frontmatter.image}`;
  const imageUrl = new URL(imagePath, baseUrl).toString();
  const canonicalUrl = new URL(`/blog/${slug}`, baseUrl).toString();
  const ogImage = (await getOgImageMeta(imagePath)) ?? { width: 1200, height: 630, type: 'image/png' };

  return {
    ...meta,
    title: frontmatter.title,
    description: frontmatter.description,
    keywords: frontmatter.tags,
    robots: ['localhost', '127.0.0.1', '[::1]'].includes(baseUrl.hostname)
      ? { index: false, follow: false }
      : meta.robots,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      ...meta.openGraph,
      url: canonicalUrl,
      title: frontmatter.title,
      description: frontmatter.description,
      type: 'article',
      images: [{ url: imageUrl, alt: frontmatter.title, ...ogImage }],
      locale: toOgLocale(frontmatter.inLanguage),
      siteName: meta.openGraph?.siteName,
      publishedTime: frontmatter.date,
      modifiedTime: frontmatter.updated ?? frontmatter.date,
      authors: [frontmatter.author.url ?? frontmatter.author.name],
      tags: frontmatter.tags,
    } as any,
    twitter: {
      ...meta.twitter,
      card: 'summary_large_image',
      title: frontmatter.title,
      description: frontmatter.description,
      images: {
        url: imageUrl,
        alt: frontmatter.title,
      },
    },
  };
}
