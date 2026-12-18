import { getAllArticles } from '@/lib/articles/parser';
import { ArticlePreview } from './article-preview';

export async function Articles() {
  const articles = (await getAllArticles()).filter(({ frontmatter }) => !frontmatter.translated);
  return (
    <section aria-label="Articles" className="divide-y border-y">
      {articles.map(({ frontmatter }, index) => (
        <ArticlePreview key={frontmatter.slug} {...frontmatter} priority={index === 0} />
      ))}
    </section>
  );
}
