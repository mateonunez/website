import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ProjectPrint } from '@/components/mate/project-print';
import { JsonLdScript } from '@/components/seo/json-ld-script';
import { fetchLatestArticles } from '@/lib/articles/fetcher';
import personal from '@/lib/config/personal';
import { getProfilePageSchema } from '@/lib/seo/json-ld';
import styles from './home.module.css';

export const metadata: Metadata = { alternates: { canonical: '/' } };
const github = `https://github.com/${personal.social.github}`;
const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export default async function HomePage() {
  const articles = await fetchLatestArticles(4);
  return (
    <>
      <JsonLdScript data={getProfilePageSchema()} />
      <div className={styles.page}>
        <div className="folio">
          <section className={styles.cover}>
            <div className={styles.intro}>
              <h1>
                {personal.intro}
                <span aria-hidden="true">.</span>
              </h1>
              <p className={styles.pitch}>{personal.bio.short}</p>
              <div className="flex items-center flex-wrap gap-x-6 gap-y-3">
                <a href="#work" className="folio-button">
                  Explore projects <ArrowDown size={17} aria-hidden />
                </a>
                <a className="folio-link" href="#writing">
                  Read the blog
                </a>
              </div>
            </div>
            <div className={styles.art} role="img" aria-label="Mio asleep across the keyboard. Neo sitting on Enter." />
          </section>
          <section id="work" className="folio-section">
            <div className={styles.heading}>
              <h2 className="folio-title">Open source</h2>
              <Link href="/open-source">
                More projects <ArrowUpRight aria-hidden size={17} />
              </Link>
            </div>
            <div className="grid gap-x-7 gap-y-9 md:grid-cols-3">
              {personal.projects.slice(0, 3).map(({ name, slug, art, text }) => (
                <a className="group" href={`${github}/${slug}${slug === 'skills' ? '#try-one' : ''}`} key={slug}>
                  <ProjectPrint art={art} />
                  <h3 className="mt-4 mb-2 flex items-center justify-between font-display font-bold text-2xl tracking-tight group-hover:underline underline-offset-4">
                    {name}
                    <ArrowUpRight size={18} aria-hidden />
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{text}</p>
                </a>
              ))}
            </div>
            <aside className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
              <p>
                An AI agent says it fixed a bug. Three tests passed.
                <strong className="block font-display text-2xl tracking-tight">Would you ship it?</strong>
              </p>
              <Link href="/blog/opentimeline/story" className="folio-link inline-flex items-center gap-2">
                Review the change <ArrowUpRight size={17} aria-hidden />
              </Link>
            </aside>
          </section>
          <section id="writing" className="folio-section grid gap-8 md:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="folio-title mb-4">Writing</h2>
              <p className="mb-5 text-muted-foreground max-w-[28ch] leading-relaxed">
                I sat down to write about AI and started with{' '}
                <Link href="/blog/rerum-novarum" className="folio-link">
                  an encyclical from 1891
                </Link>
                .
              </p>
              <Link href="/blog" className="folio-link">
                All articles
              </Link>
            </div>
            <div className="divide-y">
              {articles.map(({ frontmatter: article }) => (
                <Link key={article.slug} prefetch={false} href={`/blog/${article.slug}`} className={styles.article}>
                  <time className="folio-label" dateTime={article.date}>
                    {dateFormat.format(new Date(article.date))}
                  </time>
                  <span lang={article.inLanguage}>{article.title}</span>
                  <ArrowUpRight size={18} aria-hidden />
                </Link>
              ))}
            </div>
          </section>
          <section className="folio-section grid gap-8 sm:grid-cols-2" aria-label="More about me">
            {[
              ['/spotify', 'music', 'What’s playing', 'The songs I keep coming back to, according to Spotify.'],
              ['/about', 'about', 'About me', 'Mio and Neo, my books and a keyboard you can try.'],
            ].map(([href, art, title, description]) => (
              <Link key={href} href={href} className="group">
                <Image
                  src={`/images/home/${art}.webp`}
                  width={1200}
                  height={800}
                  alt=""
                  sizes="(max-width:640px) 90vw, 540px"
                  className="folio-ink aspect-[2.4] object-cover rounded-md"
                />
                <h2 className="mt-5 mb-2 font-display text-3xl font-bold tracking-tight group-hover:underline underline-offset-4">
                  {title}
                </h2>
                <p className="text-muted-foreground">{description}</p>
              </Link>
            ))}
          </section>
        </div>
      </div>
    </>
  );
}
