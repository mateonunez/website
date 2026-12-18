import { notFound } from 'next/navigation';
import personal from '@/lib/config/personal';
import { sectionCards } from '@/lib/seo/section-cards';
import { printArt, sharePrint } from '@/lib/seo/share-print';

export const dynamicParams = false;
export const dynamic = 'force-static';
const cards = Object.values(sectionCards);

export function generateStaticParams() {
  return cards.map(({ id }) => ({ section: id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const card = cards.find(({ id }) => id === section);
  if (!card) notFound();

  const row = card.art === 'projects' ? (section === 'repositories' ? 0 : 1) : undefined;
  const caption = section === 'review' ? 'OpenTimeline' : new URL(personal.website).hostname;
  return sharePrint(card.title, printArt(card.art, row), caption);
}
