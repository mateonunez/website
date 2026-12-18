import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import RepositoriesShowcase from '@/components/mate/open-source/repositories-showcase.wrapper';
import { ProjectPrint } from '@/components/mate/project-print';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import meta from '@/lib/config/metadata';
import personal from '@/lib/config/personal';
import { getPageMetadata } from '@/lib/seo/share-metadata';

export const metadata: Metadata = getPageMetadata('/open-source/projects', {
  title: 'Repositories',
  description:
    'Search my public GitHub repositories by name, description or language. Sort by recent pushes, stars or forks.',
  keywords: [...meta.keywords, 'open source', 'github', 'projects', 'repositories', 'code'],
});

export default function ProjectsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Open source', href: '/open-source' },
          { name: 'Repositories', href: '/open-source/projects' },
        ]}
      />
      <header className="flex items-center justify-between gap-6 py-10 md:py-16">
        <div>
          <Link className="folio-link inline-flex items-center gap-2" href="/open-source">
            <ArrowLeft size={16} aria-hidden />
            Open source
          </Link>
          <h1 className="my-4 font-display text-[clamp(1.75rem,11vw,3rem)] [overflow-wrap:anywhere] font-bold tracking-tighter md:text-7xl">
            Repositories
            <span aria-hidden="true" className="text-[var(--amber-500)]">
              .
            </span>
          </h1>
          <p className="max-w-lg text-lg text-muted-foreground">
            My public repositories on{' '}
            <a className="folio-link" href={`https://github.com/${personal.social.github}?tab=repositories`}>
              GitHub
            </a>
            , from the tools I use every day to the experiments I keep coming back to.
          </p>
        </div>
        <div aria-hidden className="hidden w-[28%] rotate-3 md:block">
          <ProjectPrint art="pitwall" />
        </div>
      </header>
      <RepositoriesShowcase />
    </>
  );
}
