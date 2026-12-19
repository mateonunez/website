import { Rss } from 'lucide-react';
import type { Metadata } from 'next';
import { Articles } from '@/components/mate/articles';
import { Cover } from '@/components/mate/cover';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import meta from '@/lib/config/metadata';
import { getPageMetadata } from '@/lib/seo/share-metadata';

export const metadata: Metadata = getPageMetadata('/blog', {
  title: 'Writing',
  description:
    'Essays and tutorials on AI agents, open source and Node.js, plus a short story about a medieval notary who counted love letters.',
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
        intro="My first post was about building this blog. Since then I’ve written about AI agents, leaving a job I loved and a medieval notary who counted love letters."
      >
        <a className="folio-link inline-flex items-center gap-2" href="/api/rss">
          <Rss size={16} aria-hidden="true" /> Subscribe via RSS
        </a>
      </Cover>
      <Articles />
    </div>
  );
}
