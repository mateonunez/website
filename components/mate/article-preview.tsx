import Image from 'next/image';
import Link from 'next/link';
import { ShareButton } from '@/components/ui/share-button';
import { dateForHumans } from '@/lib/helpers/date';
import { buildCanonicalUrl } from '@/lib/utils/sharing/url-builder';
import type { ArticleFrontmatter } from '@/types/article';
import type { ShareableArticle } from '@/types/sharing';

type ArticlePreviewProps = Pick<
  ArticleFrontmatter,
  'author' | 'date' | 'title' | 'description' | 'image' | 'slug' | 'tags' | 'inLanguage' | 'readingTime'
> & {
  featured: boolean;
};

export function ArticlePreview({
  author,
  date,
  title,
  description,
  image,
  slug,
  tags,
  inLanguage = 'en',
  readingTime,
  featured,
}: ArticlePreviewProps) {
  const share: ShareableArticle = {
    type: 'article',
    url: buildCanonicalUrl('article', slug),
    title,
    description,
    image,
    tags,
    author: author.name,
    date,
    readingTime,
  };

  const language = inLanguage.split('-')[0];
  const headingId = `title-${slug}`;

  return (
    <article data-language={language} className="@container flex items-start gap-2 border-t py-6 sm:gap-6 sm:py-8">
      <Link
        href={`/blog/${slug}`}
        aria-labelledby={headingId}
        className="group grid min-w-0 flex-1 items-center gap-2 @xl:grid-cols-[9rem_minmax(0,1fr)] @xl:gap-7 @4xl:grid-cols-[14rem_minmax(0,1fr)]"
      >
        <Image
          src={image}
          alt=""
          width={400}
          height={225}
          sizes="(max-width: 639px) 1px, (max-width: 1023px) 144px, 224px"
          className="hidden aspect-video w-full rounded-md object-cover @xl:block"
        />
        <div>
          <div className="folio-label flex flex-wrap items-center gap-x-3 gap-y-1">
            <time dateTime={date} lang={inLanguage}>
              {dateForHumans(date, inLanguage)}
            </time>
            <span>{readingTime} min read</span>
            <span className="text-primary">{language.toUpperCase()}</span>
          </div>
          <h2
            id={headingId}
            lang={inLanguage}
            className="my-2 text-pretty [overflow-wrap:anywhere] font-display text-2xl font-bold leading-tight tracking-tight group-hover:underline decoration-amber-500 decoration-2 underline-offset-4 lg:text-3xl"
          >
            {title}
          </h2>
          {featured && (
            <p lang={inLanguage} className="max-w-[65ch] text-pretty text-muted-foreground leading-relaxed mb-3">
              {description}
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            {author.name}
            {tags.length > 0 && (
              <span lang={inLanguage} className="ml-3 [overflow-wrap:anywhere]">
                {tags.slice(0, 3).join(' · ')}
              </span>
            )}
          </p>
        </div>
      </Link>
      <ShareButton content={share} size="icon" tooltipText="Share article" />
    </article>
  );
}
