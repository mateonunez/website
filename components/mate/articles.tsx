import { getAllArticles } from '@/lib/articles/parser';
import { ArticlePreview } from './article-preview';
import styles from './articles.module.css';

export async function Articles() {
  const articles = (await getAllArticles()).filter(({ frontmatter }) => !frontmatter.translated);
  const languages = articles.map(({ frontmatter }) => (frontmatter.inLanguage ?? 'en').split('-')[0]);
  const filters = [
    { value: 'all', label: 'All', count: articles.length },
    { value: 'en', label: 'English', count: languages.filter((language) => language === 'en').length },
    { value: 'it', label: 'Italiano', count: languages.filter((language) => language === 'it').length },
  ];

  return (
    <section id="archive" aria-label="Articles" className={`${styles.archive} scroll-mt-24 border-y`}>
      <fieldset className="flex flex-wrap gap-x-5 sm:gap-x-8">
        <legend className="sr-only">Filter articles by language</legend>
        {filters.map(
          ({ value, label, count }) =>
            count > 0 && (
              <label key={value} className="cursor-pointer">
                <input
                  type="radio"
                  name="language"
                  value={value}
                  defaultChecked={value === 'all'}
                  className="peer sr-only"
                />
                <span className="inline-flex items-baseline gap-1.5 border-b-2 border-transparent py-4 font-medium text-muted-foreground hover:text-foreground peer-checked:border-amber-500 peer-checked:text-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                  <span lang={value === 'it' ? 'it' : 'en'}>{label}</span>
                  <span className="font-mono text-xs">{count}</span>
                </span>
              </label>
            ),
        )}
      </fieldset>
      {articles.map(({ frontmatter }, index) => (
        <ArticlePreview
          key={frontmatter.slug}
          {...frontmatter}
          featured={index === 0 || frontmatter.tags.includes('racconto')}
        />
      ))}
    </section>
  );
}
