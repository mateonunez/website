import { ArrowUpRight, Github, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AboutMeWrapper from '@/components/mate/about-me.wrapper';
import GitHubCommunityWrapper from '@/components/mate/open-source/github-community.wrapper';
import LastActivityWrapper from '@/components/mate/open-source/last-activity.wrapper';
import PlayerWrapper from '@/components/mate/spotify/player.wrapper';
import { PlaylistsCarousel } from '@/components/mate/spotify/playlists-carousel';
import RecentlyPlayedWrapper from '@/components/mate/spotify/recently-played.wrapper';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import { JsonLdScript } from '@/components/seo/json-ld-script';
import { fetchLatestArticles } from '@/lib/articles/fetcher';
import personal from '@/lib/config/personal';
import { getProfilePageSchema } from '@/lib/seo/json-ld';
import styles from './home.module.css';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const covers = {
  world: {
    title: 'A World of My Own',
    image: 'summit',
    alt: 'Mateo, Neo and Mio watching the sun over the mountains.',
  },
  journal: { title: 'The Illustrated Journal', image: 'journal', alt: 'A typewriter above the rooftops of Milan.' },
  atelier: {
    title: 'The Engineer’s Atelier',
    image: 'atelier',
    alt: 'Neo inspecting the inner workings of a computer.',
  },
};

const github = `https://github.com/${personal.social.github}`;
const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export default async function HomePage({ searchParams }: PageProps<'/'>) {
  const preview = process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development';
  const requested = preview && (await searchParams).edition;
  const edition = requested === 'journal' || requested === 'atelier' ? requested : 'world';
  const cover = covers[edition];
  const articles = await fetchLatestArticles(4);
  const writing = (
    <section className={styles.section} id="writing">
      <div className={styles.heading}>
        <h2>Writing</h2>
        <Link href="/blog">
          All articles <ArrowUpRight />
        </Link>
      </div>
      {articles.map(({ frontmatter: article }) => (
        <Link key={article.slug} href={`/blog/${article.slug}`} className={styles.article}>
          <time dateTime={article.date}>{dateFormat.format(new Date(article.date))}</time>
          <span lang={article.inLanguage}>{article.title}</span>
          <ArrowUpRight />
        </Link>
      ))}
    </section>
  );

  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }]} />
      <JsonLdScript data={getProfilePageSchema()} />
      <div className={styles.home} data-edition={edition}>
        <div className={styles.wrap}>
          <section className={styles.cover}>
            <div className={styles.intro}>
              <div className={styles.place}>
                <MapPin size={16} /> {personal.location.display}
              </div>
              <h1>
                {personal.name}
                <span>.</span>
              </h1>
              <p>{personal.bio.short}</p>
              <div className={styles.actions}>
                <Link href="/blog/opentimeline/story">
                  OpenTimeline demo <ArrowUpRight />
                </Link>
                <a href={github}>
                  <Github /> GitHub
                </a>
              </div>
            </div>
            <Image
              className={styles.art}
              src={`/images/home/${cover.image}.webp`}
              alt={cover.alt}
              width={1536}
              height={1024}
              sizes="(max-width: 860px) 100vw, (max-width: 1280px) 60vw, 810px"
              preload
            />
          </section>
          {edition === 'journal' && writing}
          <section className={styles.section} id="work">
            <div className={styles.heading}>
              <h2>Selected work</h2>
              <Link href="/open-source/projects">
                All projects <ArrowUpRight />
              </Link>
            </div>
            <div className={styles.grid}>
              {personal.projects.map(({ name, art, text }) => (
                <a key={name} href={`${github}/${name.toLowerCase()}`}>
                  <div className={styles.print} style={{ backgroundPosition: art }} />
                  <h3>
                    {name}
                    <ArrowUpRight />
                  </h3>
                  <p>{text}</p>
                </a>
              ))}
            </div>
          </section>
          {edition !== 'journal' && writing}
          <section className={styles.section}>
            <div className={styles.heading}>
              <h2>Off the clock</h2>
              <a href={`mailto:${personal.email}`}>
                Get in touch <ArrowUpRight />
              </a>
            </div>
            <details>
              <summary>About me &amp; my bookshelf</summary>
              <AboutMeWrapper />
            </details>
            <details>
              <summary>Music &amp; playlists</summary>
              <PlayerWrapper />
              <RecentlyPlayedWrapper />
              <PlaylistsCarousel />
            </details>
            <details>
              <summary>Open source activity &amp; community</summary>
              <LastActivityWrapper />
              <GitHubCommunityWrapper />
            </details>
          </section>
          {preview && (
            <nav aria-label="Compare homepage designs" className={styles.compare}>
              {Object.entries(covers).map(([id, { title }]) => (
                <Link key={id} href={`/?edition=${id}`} aria-current={edition === id ? 'page' : undefined}>
                  {title}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
