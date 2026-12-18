import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import localFont from 'next/font/local';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArticleComments } from '@/components/mate/article-comments';
import { ArticleSeriesNav } from '@/components/mate/article-series-nav';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ShareButton } from '@/components/ui/share-button';
import type { ArticleSeries } from '@/lib/config/article-series';
import { dateForHumans } from '@/lib/helpers/date';
import type { Article, ArticleFrontmatter } from '@/types/article';
import type { ShareableArticle } from '@/types/sharing';

const reading = localFont({
  src: '../../app/fonts/source-serif-4-latin.woff2',
  weight: '200 900',
  adjustFontFallback: 'Times New Roman',
});

interface ArticleLayoutProps {
  article: ArticleFrontmatter;
  relatedArticles: Article[];
  series?: {
    seriesData: ArticleSeries;
    currentOrder: number;
  };
  children: ReactNode;
}

export function ArticleLayout({ article, relatedArticles, series, children }: ArticleLayoutProps) {
  const { title, slug, date, readingTime, tags, author, description, image, inLanguage, permalink } = article;
  const share: ShareableArticle = {
    type: 'article',
    url: permalink,
    title,
    description,
    image,
    tags,
    author: author.name,
    date,
    readingTime,
  };
  return (
    <div className="mx-auto w-[90%] max-w-[46rem] py-8 md:py-14">
      <Link href="/blog" className="folio-link inline-flex items-center gap-2">
        <ArrowLeft size={16} aria-hidden="true" />
        All writing
      </Link>
      <article>
        <header className="mt-6 mb-8 border-b pb-6">
          <h1
            lang={inLanguage}
            className="font-display text-balance text-[clamp(2rem,4.6vw,3.37rem)] leading-[1.09] font-bold tracking-[-.045em] [overflow-wrap:anywhere]"
          >
            {title}
          </h1>
          <div className="mt-6 flex items-center flex-wrap gap-3 text-sm text-muted-foreground">
            <Avatar className="size-8">
              <AvatarImage src={author.image} alt="" />
              <AvatarFallback>{author.name[0]}</AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">{author.name}</span>
            <time dateTime={date}>{dateForHumans(date)}</time>
            <span>{readingTime} min read</span>
            <ShareButton className="ml-auto" content={share} size="sm" showLabel showTooltip={false} />
          </div>
        </header>
        {series && (
          <ArticleSeriesNav
            seriesName={series.seriesData.name}
            currentOrder={series.currentOrder}
            articles={series.seriesData.articles}
          />
        )}
        <div lang={inLanguage} className={reading.className}>
          {children}
        </div>
        {tags.length > 0 && <p className="folio-label mt-10">{tags.join(' · ')}</p>}
      </article>
      {relatedArticles.length > 0 && (
        <section className="mt-8 border-t pt-6">
          <h2 className="folio-title">Read next</h2>
          {relatedArticles.map(({ frontmatter }) => (
            <Link
              key={frontmatter.slug}
              href={`/blog/${frontmatter.slug}`}
              lang={frontmatter.inLanguage}
              className="flex items-center justify-between gap-5 py-4 font-medium hover:underline underline-offset-4"
            >
              {frontmatter.title}
              <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </section>
      )}
      <ArticleComments slug={slug} />
    </div>
  );
}
