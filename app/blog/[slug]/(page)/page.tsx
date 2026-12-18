import type { Metadata } from 'next';
import type { JSX } from 'react';
import { ArticleAnalytics } from '@/components/mate/article-analytics';
import { ArticleLayout } from '@/components/mate/article-layout';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import { JsonLdScript } from '@/components/seo/json-ld-script';
import { getArticle, getArticleSlugs, getRelatedArticles } from '@/lib/articles/parser';
import { getArticleSeries, getSeriesOrder } from '@/lib/config/article-series';
import meta from '@/lib/config/metadata';
import { getBlogPostingSchema } from '@/lib/seo/json-ld';
import { articleImageUrl, toOgLocale } from '@/lib/seo/og-image';
import { shareImageSize } from '@/lib/seo/share-metadata';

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
  const imageUrl = articleImageUrl(frontmatter.permalink);

  return {
    ...meta,
    title: frontmatter.title,
    description: frontmatter.description,
    keywords: frontmatter.tags,
    robots: frontmatter.unlisted ? { index: false, follow: false } : meta.robots,
    alternates: {
      canonical: frontmatter.permalink,
    },
    openGraph: {
      ...meta.openGraph,
      url: frontmatter.permalink,
      title: frontmatter.title,
      description: frontmatter.description,
      type: 'article',
      images: [{ url: imageUrl, alt: frontmatter.title, ...shareImageSize }],
      locale: toOgLocale(frontmatter.inLanguage),
      siteName: meta.openGraph?.siteName,
      publishedTime: frontmatter.date,
      modifiedTime: frontmatter.updated ?? frontmatter.date,
      authors: [frontmatter.author.url],
      tags: frontmatter.tags,
    },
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
