import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { compileMDX } from 'next-mdx-remote/rsc';
import { cache } from 'react';
import readingTime from 'reading-time';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import mdxComponents from '@/components/mdx';
import config from '@/lib/config';
import personal from '@/lib/config/personal';
import type { Article, ArticleFrontmatter } from '@/types/article';

export const getArticleSlugs = cache(async (): Promise<string[]> => {
  const fullPath = path.join(process.cwd(), './articles');
  const articles = readdirSync(fullPath);
  const slugs = articles.filter((file) => /\.mdx$/.test(file)).map((file) => file.replace(/\.mdx$/, ''));
  return slugs;
});

export const getAllArticles = cache(async (): Promise<Article[]> => {
  const slugs = await getArticleSlugs();
  const articles: Article[] = [];
  for (const slug of slugs) {
    const article = await getArticle({ slug });
    articles.push(article);
  }
  return articles
    .filter((article) => !article.frontmatter.unlisted)
    .sort((a, b) => (a.frontmatter.date > b.frontmatter.date ? -1 : 1));
});

export const getArchive = async () => (await getAllArticles()).filter(({ frontmatter }) => !frontmatter.translated);

export const getLastArticle = cache(async (): Promise<Article> => {
  const [lastArticle] = await getAllArticles();
  return lastArticle;
});

export const getRelatedArticles = cache(async (currentArticle: ArticleFrontmatter): Promise<Article[]> => {
  const allArticles = await getAllArticles();
  const related = allArticles
    .filter((article) => article.frontmatter.slug !== currentArticle.slug)
    .filter((article) => article.frontmatter.tags.some((tag) => currentArticle.tags.includes(tag)));

  return related.slice(0, config.article.relatedArticles);
});

export function getRawArticle(slug: string): string {
  const fullPath = path.join(process.cwd(), './articles', `${slug}.mdx`);
  const articleRaw = readFileSync(fullPath, 'utf8');
  return articleRaw;
}

export const getArticle = cache(async ({ slug }: { slug: string }): Promise<Article> => {
  const rawArticle = getRawArticle(slug);
  const { content, frontmatter } = await compile(rawArticle);

  const permalink = new URL(`/blog/${slug}`, config.baseUrl).toString();
  const timeToRead = readingTime(rawArticle);

  const defaultAuthor = {
    name: personal.name,
    url: `https://github.com/${personal.social.github}`,
    image: new URL(personal.assets.avatar, personal.website).toString(),
  };

  return {
    content,
    frontmatter: {
      title: (frontmatter.title as string).replaceAll('`', ''),
      description: frontmatter.description as string,
      date: frontmatter.date ? new Date(frontmatter.date as string).toISOString() : new Date().toISOString(),
      updated: frontmatter.updated ? new Date(frontmatter.updated as string).toISOString() : undefined,
      slug,
      permalink,
      readingTime: Math.ceil(timeToRead.minutes),
      tags: (frontmatter.tags as string[]) || [],
      categories: (frontmatter.categories as string[]) || [],
      image: (frontmatter.image as string) || '/card.png',
      inLanguage: (frontmatter.schema as { inLanguage?: string } | undefined)?.inLanguage,
      author: { ...defaultAuthor, ...(frontmatter.author as Partial<ArticleFrontmatter['author']>) },
      translated: frontmatter.translated || false,
      unlisted: frontmatter.unlisted === true,
    },
  };
});

export async function compile(articleRaw: string) {
  const { content, frontmatter } = await compileMDX({
    source: articleRaw,
    components: mdxComponents,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [[rehypeSlug]],
      },
    },
  });

  return { content, frontmatter };
}
