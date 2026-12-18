import { ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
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
      <article aria-labelledby="article-title">
        <header className="mt-6 mb-8 border-b pb-6">
          <h1
            id="article-title"
            tabIndex={-1}
            lang={inLanguage}
            className="scroll-mt-24 font-display text-balance text-[clamp(2rem,4.6vw,3.37rem)] leading-[1.09] font-bold tracking-[-.045em] [overflow-wrap:anywhere]"
          >
            {title}
          </h1>
          <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
            <Avatar className="size-10">
              <AvatarImage src={author.image} alt="" />
              <AvatarFallback>{author.name[0]}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="font-medium text-foreground">{author.name}</p>
              <p className="flex flex-wrap gap-x-3">
                <time dateTime={date} lang={inLanguage}>
                  {dateForHumans(date, inLanguage)}
                </time>
                <span>{readingTime} min read</span>
              </p>
            </div>
            <ShareButton
              className="ml-auto shrink-0 max-sm:size-11 max-sm:[&_span]:hidden max-sm:[&_svg]:mr-0"
              content={share}
              size="sm"
              showLabel
              showTooltip={false}
            />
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
        {tags.length > 0 && (
          <p lang={inLanguage} className="folio-label mt-10 text-pretty [overflow-wrap:anywhere]">
            {tags.join(' · ')}
          </p>
        )}
      </article>
      <nav
        aria-label="After reading"
        className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4 text-sm"
      >
        <Link href="/blog#archive" className="folio-link inline-flex min-h-11 items-center gap-2">
          <ArrowLeft size={16} aria-hidden="true" />
          All writing
        </Link>
        <a href="#article-title" className="folio-link inline-flex min-h-11 items-center gap-2">
          Back to top
          <ArrowUp size={16} aria-hidden="true" />
        </a>
      </nav>
      {relatedArticles.length > 0 && (
        <section className="mt-10">
          <h2 className="folio-title mb-5">Read next</h2>
          {relatedArticles.map(({ frontmatter }) => (
            <Link
              key={frontmatter.slug}
              href={`/blog/${frontmatter.slug}`}
              className="group flex items-center justify-between gap-5 border-t py-4"
            >
              <span>
                <span
                  lang={frontmatter.inLanguage}
                  className="block text-pretty font-display text-xl font-bold tracking-tight group-hover:underline decoration-amber-500 decoration-2 underline-offset-4"
                >
                  {frontmatter.title}
                </span>
                <span className="folio-label">
                  {frontmatter.readingTime} min read · {(frontmatter.inLanguage ?? 'en').split('-')[0].toUpperCase()}
                </span>
              </span>
              <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </section>
      )}
      <ArticleComments slug={slug} />
    </div>
  );
}
