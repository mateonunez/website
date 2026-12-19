import Link from 'next/link';
import { Cover } from '@/components/mate/cover';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import personal from '@/lib/config/personal';
import { getPageMetadata } from '@/lib/seo/share-metadata';
import { Bookshelf } from './bookshelf';
import { Keyboard } from './keyboard';

export const metadata = getPageMetadata('/about', { title: 'About me', description: personal.bio.full });

export default function AboutPage() {
  return (
    <div className="folio">
      <BreadcrumbSchema items={[{ name: 'About', href: '/about' }]} />
      <Cover
        title={personal.intro}
        image="about"
        alt="Neo and Mio by the window, with a keyboard and a stack of books on the desk."
        intro={
          <>
            I was born in Colombia and live in Italy. I build AI agents and make mobile games, usually with{' '}
            <Link href="/spotify" className="folio-link">
              music on
            </Link>
            . The white cat is Mio. The black one is Neo.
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
            I usually say I taught myself to code. That leaves out a lot of people I’ve never met who shared their code
            or wrote about how they solved a problem. These days I share my{' '}
            <Link href="/open-source" className="folio-link">
              open source projects
            </Link>{' '}
            and occasionally{' '}
            <Link href="/blog" className="folio-link">
              write
            </Link>{' '}
            about them.
          </p>
          <p>
            I use{' '}
            <a className="folio-link" href="https://github.com/mateonunez/pitwall">
              Pitwall
            </a>{' '}
            to check on my coding agents from my phone. A week later, when I’ve forgotten why we changed something, I
            open{' '}
            <Link href="/blog/opentimeline" className="folio-link">
              OpenTimeline
            </Link>
            .
          </p>
          <p>
            I spent three years at{' '}
            <Link href="/blog/grazie-bonusx" className="folio-link" lang="it">
              BonusX
            </Link>{' '}
            writing software to help people navigate Italian bureaucracy. I already had plenty of experience as a user.
            Now I’m a {personal.jobTitle} at {personal.company}. I still think about{' '}
            <Link className="folio-link" href="/blog/rerum-novarum">
              what happens to people’s work
            </Link>{' '}
            when we automate a piece of it.
          </p>
        </div>
      </section>
      <section id="keyboard" className="folio-section grid gap-6 md:grid-cols-[2fr_3fr]">
        <div>
          <h2 className="folio-title">My keyboard</h2>
          <p id="keyboard-hint" className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
            I use the Colemak layout. Select Colemak and type <code>hjkl</code> on a QWERTY keyboard. You’ll get{' '}
            <code>hnei</code>, the four keys I use to move around in Vim.
          </p>
          <a className="folio-link inline-block mt-5" href="https://github.com/mateonunez/dotfiles">
            My dotfiles
          </a>
        </div>
        <Keyboard />
      </section>
      <Bookshelf books={personal.bookshelf} />
    </div>
  );
}
