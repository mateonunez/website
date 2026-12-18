import Link from 'next/link';
import { Cover } from '@/components/mate/cover';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import personal from '@/lib/config/personal';
import { getPageMetadata } from '@/lib/seo/share-metadata';
import { Keyboard } from './keyboard';

export const metadata = getPageMetadata('/about', { title: 'About me', description: personal.bio.full });

export default function AboutPage() {
  return (
    <div className="folio">
      <BreadcrumbSchema items={[{ name: 'About', href: '/about' }]} />
      <Cover
        title="I’m Mateo"
        image="about"
        alt="Neo and Mio by the window, with a keyboard and a stack of books on the desk."
        intro={
          <>
            I’m a software engineer. I write in English and Italian, usually with{' '}
            <Link href="/spotify" className="folio-link">
              music on
            </Link>
            . The two by the window are Neo and Mio.
          </>
        }
      >
        <a className="folio-button" href={`mailto:${personal.email}`}>
          {personal.email}
        </a>
        <a className="folio-link" href={`https://github.com/${personal.social.github}`}>
          GitHub
        </a>
      </Cover>
      <section className="folio-section grid gap-6 md:grid-cols-[2fr_3fr]">
        <h2 className="folio-title">What I work on</h2>
        <div className="space-y-5 leading-relaxed text-lg">
          <p>
            A week after an agent finishes a task, I usually have a pretty specific question. Did the fix hold up after
            a restart? What did we actually test?
          </p>
          <p>
            That’s why I built{' '}
            <Link href="/blog/opentimeline" className="folio-link">
              OpenTimeline
            </Link>
            . With{' '}
            <a className="folio-link" href="https://github.com/mateonunez/pitwall">
              Pitwall
            </a>{' '}
            I can see who needs me right now. With OpenTimeline I can go back and see what actually happened.
          </p>
          <p>
            I spent three years at{' '}
            <Link href="/blog/grazie-bonusx" className="folio-link" lang="it">
              BonusX
            </Link>
            . I’m now a {personal.jobTitle} at {personal.company}. I still think about{' '}
            <Link className="folio-link" href="/blog/rerum-novarum">
              what happens to people’s work
            </Link>{' '}
            when we automate a piece of it.
          </p>
        </div>
      </section>
      <section className="folio-section grid gap-6 md:grid-cols-[2fr_3fr]">
        <div>
          <h2 className="folio-title">My keyboard</h2>
          <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
            I type on Colemak. In Vim I use <code>hnei</code> where you’d expect <code>hjkl</code>. Switch layouts and
            watch the four keys under your right hand.
          </p>
          <a className="folio-link inline-block mt-5" href="https://github.com/mateonunez/dotfiles">
            My dotfiles
          </a>
        </div>
        <Keyboard />
      </section>
      <section className="folio-section grid gap-6 md:grid-cols-[2fr_3fr]">
        <h2 className="folio-title">On my bookshelf</h2>
        <ul className="divide-y">
          {personal.bookshelf.map(({ label, author }) => (
            <li key={label} className="flex py-5 flex-wrap items-baseline justify-between gap-2 first:pt-0">
              <span className="font-display text-2xl font-medium tracking-tight">{label}</span>
              <span className="text-muted-foreground">{author}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
