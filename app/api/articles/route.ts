import { getArchive } from '@/lib/articles/parser';

export const dynamic = 'force-static';

export async function GET() {
  const articles = await getArchive();
  return Response.json(
    articles.map(({ frontmatter }) => {
      const { slug, title, inLanguage, readingTime, tags } = frontmatter;
      return { slug, title, lang: (inLanguage ?? 'en').split('-')[0], minutes: readingTime, tags };
    }),
  );
}
