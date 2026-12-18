import Image from 'next/image';
import Link from 'next/link';
import { ShareButton } from '@/components/ui/share-button';
import { dateForHumans } from '@/lib/helpers/date';
import { buildCanonicalUrl } from '@/lib/utils/sharing/url-builder';
import type { ArticleFrontmatter } from '@/types/article';
import type { ShareableArticle } from '@/types/sharing';

type ArticlePreviewProps = Pick<
  ArticleFrontmatter,
  'author' | 'date' | 'title' | 'description' | 'image' | 'slug' | 'tags' | 'inLanguage'
> & {
  readingTime?: number;
  priority?: boolean;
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
  priority = false,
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

  return (
    <article className="flex items-start gap-2 py-6 sm:gap-6 sm:py-8">
      <Link
        href={`/blog/${slug}`}
        className="group grid flex-1 items-center gap-2 sm:grid-cols-[9rem_1fr] sm:gap-7 lg:grid-cols-[13rem_1fr]"
      >
        <Image
          src={image}
          alt=""
          width={400}
          height={225}
          sizes="(max-width: 639px) 1px, (max-width: 1023px) 144px, 208px"
          className="hidden aspect-video w-full object-cover sm:block"
        />
        <div>
          <div className="folio-label flex flex-wrap items-center gap-x-3 gap-y-1">
            <time dateTime={date}>{dateForHumans(date)}</time>
            {readingTime && <span>{readingTime} min read</span>}
            <span className="text-primary">{inLanguage.split('-')[0].toUpperCase()}</span>
          </div>
          <h2
            lang={inLanguage}
            className="my-2 text-pretty font-display text-2xl font-bold leading-tight tracking-tight group-hover:underline underline-offset-4 lg:text-3xl"
          >
            {title}
          </h2>
          {priority && (
            <p lang={inLanguage} className="max-w-[65ch] text-muted-foreground leading-relaxed mb-3">
              {description}
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            {author.name}
            {tags.length > 0 && <span className="ml-3">{tags.slice(0, 3).join(' · ')}</span>}
          </p>
        </div>
      </Link>
      <ShareButton content={share} size="icon" tooltipText="Share article" />
    </article>
  );
}
