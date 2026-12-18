import path from 'node:path';
import { notFound } from 'next/navigation';
import sharp from 'sharp';
import { getArticle, getArticleSlugs } from '@/lib/articles/parser';
import { dateForHumans } from '@/lib/helpers/date';
import { printArt, sharePrint } from '@/lib/seo/share-print';

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Many older covers already have headlines. Give each piece a print without overprinting its original cover.
function articlePrint(slug: string) {
  switch (slug) {
    case 'la-soglia-irrevocabile':
      return sharp(path.join(process.cwd(), 'public/images/articles/la-soglia-irrevocabile/cover.jpg'));
    case 'opentimeline':
      return printArt('projects', 1);
    case 'still-a-little-space-to-step-away':
      return printArt('projects-more', 1);
    case 'rerum-novarum':
      return printArt('projects', 2);
    case 'asterism-the-bf-of-lyra':
      return printArt('projects-more', 0);
    case 'grazie-bonusx':
      return printArt('about');
    case 'consuming-spotify-apis':
      return printArt('music');
    case 'nextjs-appdir-migration':
      return printArt('lost');
    case 'you-should-use-node-test-act-one':
      return printArt('atelier');
    case 'you-should-use-node-test-act-two':
      return printArt('projects-more', 2);
    default:
      return printArt('journal');
  }
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(await getArticleSlugs()).includes(slug)) notFound();
  const { frontmatter } = await getArticle({ slug });
  const date = dateForHumans(frontmatter.date, frontmatter.inLanguage);
  return sharePrint(frontmatter.title, articlePrint(slug), date);
}
