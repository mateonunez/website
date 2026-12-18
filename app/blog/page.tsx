import { Rss } from 'lucide-react';
import type { Metadata } from 'next';
import { Articles } from '@/components/mate/articles';
import { Cover } from '@/components/mate/cover';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import meta from '@/lib/config/metadata';
import { getPageMetadata } from '@/lib/seo/share-metadata';

export const metadata: Metadata = getPageMetadata('/blog', {
  title: 'Writing',
  description: `Essays, tutorials and short fiction by ${meta.author.name}. Coding agents, open source, Node.js and a story about love letters. In English and Italian.`,
  keywords: [
    ...meta.keywords,
    'blog',
    'articles',
    'tutorials',
    'node test runner',
    'testing',
    'technical writing',
    'short fiction',
    'how to',
  ],
});

export default function BlogPage() {
  return (
    <div className="folio">
      <BreadcrumbSchema items={[{ name: 'Writing', href: '/blog' }]} />
      <Cover
        title="Writing"
        image="journal"
        alt="A typewriter overlooking the rooftops of Milan, a sheet of paper turning into swallows."
        intro="My first post was about building this blog. Since then I’ve written about testing code, leaving a job I loved and a medieval notary who counted love letters."
      >
        <a className="folio-link inline-flex items-center gap-2" href="/api/rss">
          <Rss size={16} aria-hidden="true" /> Subscribe via RSS
        </a>
      </Cover>
      <Articles />
    </div>
  );
}
