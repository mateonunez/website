import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Cover } from '@/components/mate/cover';
import GitHubCommunityWrapper from '@/components/mate/open-source/github-community.wrapper';
import LastActivityWrapper from '@/components/mate/open-source/last-activity.wrapper';
import RepositoriesShowcase from '@/components/mate/open-source/repositories-showcase.wrapper';
import { ProjectPrint } from '@/components/mate/project-print';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import meta from '@/lib/config/metadata';
import personal from '@/lib/config/personal';
import { getPageMetadata } from '@/lib/seo/share-metadata';

export const metadata: Metadata = getPageMetadata('/open-source', {
  title: 'Open source',
  description:
    'What I use to keep track of coding agents, check their work and step away from my Mac. Try OpenTimeline, Pitwall and my agent skills.',
  keywords: [...meta.keywords, 'open source', 'GitHub', 'OpenTimeline', 'Pitwall', 'agent skills'],
});

const github = `https://github.com/${personal.social.github}`;
const guides: Record<(typeof personal.projects)[number]['slug'], { label: string; href: string }> = {
  opentimeline: { label: 'Read the story', href: '/blog/opentimeline' },
  pitwall: { label: 'Watch the walkthrough', href: `${github}/pitwall/blob/main/preview/pitwall-dashboard.mp4` },
  skills: { label: 'Try a skill', href: `${github}/skills#try-one` },
  ait: { label: 'Run it locally', href: `${github}/ait#quick-start` },
  qwentum: { label: 'Compare two runs', href: `${github}/qwentum#did-the-model-fix-a-mistake-or-finally-finish` },
  still: { label: 'Read the story', href: '/blog/still-a-little-space-to-step-away' },
};

export default function OpenSourcePage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Open source', href: '/open-source' }]} />
      <Cover
        title="Open source"
        image="atelier"
        alt="Neo inspecting the moving parts of a computer."
        intro="I used to jump between tmux panes to see which agent needed me. Then I’d go digging through chat logs to find the test results. That’s how I ended up building Pitwall and OpenTimeline."
      >
        <Link className="folio-button" href="/blog/opentimeline/story">
          OpenTimeline demo
        </Link>
        <Link className="folio-link" href="/open-source/projects">
          All projects
        </Link>
      </Cover>
      <section className="folio-section">
        <h2 className="folio-title">What I work on</h2>
        <div className="mt-7 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {personal.projects.map(({ name, slug, art, text }) => (
            <article key={slug} className="flex flex-col gap-3">
              <a className="group" href={`${github}/${slug}`}>
                <ProjectPrint art={art} />
                <h3 className="mt-4 flex items-center justify-between [overflow-wrap:anywhere] font-display text-2xl font-bold tracking-tight group-hover:underline underline-offset-4">
                  {name}
                  <ArrowUpRight aria-hidden size={19} />
                </h3>
              </a>
              <p className="grow text-muted-foreground leading-relaxed">{text}</p>
              <Link className="folio-link self-start" href={guides[slug].href}>
                {guides[slug].label}
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="folio-section">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="folio-title">Recent pushes</h2>
          <Link className="folio-link" href="/open-source/projects">
            Browse repositories
          </Link>
        </div>
        <RepositoriesShowcase limit={4} />
      </section>
      <div className="folio-section grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <section>
          <h2 className="folio-title mb-5">GitHub activity</h2>
          <LastActivityWrapper />
        </section>
        <section>
          <h2 className="folio-title mb-5">Community</h2>
          <GitHubCommunityWrapper />
        </section>
      </div>
    </>
  );
}
