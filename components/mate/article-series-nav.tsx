import Link from 'next/link';
import type { ArticleSeries } from '@/lib/config/article-series';

interface ArticleSeriesNavProps {
  seriesName: string;
  currentOrder: number;
  articles: ArticleSeries['articles'];
}

export function ArticleSeriesNav({ seriesName, currentOrder, articles }: ArticleSeriesNavProps) {
  return (
    <nav aria-label={seriesName} className="mb-8">
      <p className="folio-label mb-2">
        {seriesName} · Part {currentOrder} of {articles.length}
      </p>
      <ol className="space-y-2">
        {[...articles]
          .sort((a, b) => a.order - b.order)
          .map(({ title, slug, order }) => (
            <li key={slug}>
              {order === currentOrder ? (
                <span aria-current="page" className="font-semibold">
                  {title}
                </span>
              ) : (
                <Link className="folio-link" href={`/blog/${slug}`}>
                  {title}
                </Link>
              )}
            </li>
          ))}
      </ol>
    </nav>
  );
}
