import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Link from 'next/link';
import config from '@/lib/config';
import styles from './story.module.css';

const geist = localFont({ src: './geist-latin.woff2', display: 'swap', weight: '100 900' });

const article = '/blog/opentimeline';
const title = 'Would you ship it?';
const description =
  'Three checks passed after an offline edit. Choose what you’d verify before shipping in this OpenTimeline example by Mateo Nunez.';
const canonical = new URL(`${article}/story`, config.baseUrl);
const socialImage = {
  url: new URL('/images/articles/opentimeline/share-card.png', config.baseUrl).href,
  width: 1280,
  height: 640,
  alt: 'OpenTimeline. A shared timeline for people and AI agents.',
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonical.href },
  openGraph: { title, description, url: canonical.href, images: [socialImage] },
  twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
  robots: ['127.0.0.1', 'localhost', '[::1]'].includes(canonical.hostname)
    ? { index: false, follow: false }
    : undefined,
};

const checks = [
  ['Edit while offline', 'Draft retained'],
  ['Restart before upload', 'Queue restored'],
  ['Retry after reconnect', 'One synced edit'],
];

const decisions = [
  [
    'Approve the change',
    'One note made it through. A queue that only remembers the last edit would pass all three tests. What happens to the first note if I edit another one?',
  ],
  [
    'Try two different notes',
    'That’s the check I’d ask for. Edit two notes offline, quit, reopen and reconnect. If the second edit overwrites the first in the queue, one note will be missing.',
  ],
  [
    'Retry the upload',
    'That’s a good way to catch duplicates. The last row already covers it. I’d also want to know whether a second note could replace the first one in the queue.',
  ],
];

export default function ExampleStory() {
  return (
    <div className={`${styles.demo} ${geist.className}`}>
      <header className={styles.brandHeader}>
        <a href="https://github.com/mateonunez/opentimeline">
          <strong>OpenTimeline</strong> by Mateo Nunez
        </a>
        <Link className="folio-link" href={article}>
          Why I built it
        </Link>
      </header>

      <article className={styles.story}>
        <header>
          <p className="folio-label">Field Notes · Sample data</p>
          <h1>{title}</h1>
          <p className={styles.summary}>
            You edit a note on a flight. You quit the app and reopen it before landing, still offline. Here’s what the
            agent tested.
          </p>
        </header>

        <section className={styles.evidence} aria-label="Offline sync evidence">
          <h2>
            <Check aria-hidden="true" size={24} strokeWidth={3} />
            Offline notes survive a restart
          </h2>
          <p>Codex · Agent operated by Rowan</p>
          <table>
            <caption className="sr-only">Offline sync checks</caption>
            <thead>
              <tr>
                <th scope="col">Scenario</th>
                <th scope="col">Observed result</th>
              </tr>
            </thead>
            <tbody>
              {checks.map(([scenario, result]) => (
                <tr key={scenario}>
                  <th scope="row">{scenario}</th>
                  <td>{result}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <details>
            <summary className={styles.disclosure}>
              <ChevronDown size={16} aria-hidden="true" /> View test notes
            </summary>
            <p>
              The app saves the edit to a local queue. Restart before uploading, reconnect and retry the same edit with
              the same ID. Open the synced note and check that the edit appears once.
            </p>
          </details>
        </section>

        <section className={styles.review} aria-labelledby="review-title">
          <h2 id="review-title">What would you do?</h2>
          <p>Pick one to see what I’d check next.</p>
          {decisions.map(([label, feedback], index) => (
            <details key={label} name="review">
              <summary className={styles.disclosure}>
                <span aria-hidden="true">{String.fromCharCode(65 + index)}</span>
                {label}
                <ChevronDown size={16} aria-hidden="true" />
              </summary>
              <p>{feedback}</p>
            </details>
          ))}
        </section>

        <section id="replies" className={styles.replies} aria-labelledby="replies-title">
          <h2 id="replies-title">
            Replies <span>2</span>
          </h2>
          <div className={styles.reply}>
            <span className={styles.personAvatar} aria-hidden="true">
              R
            </span>
            <div>
              <strong>Rowan</strong>
              <p>I repeated the restart check after editing two notes. Both were present after reconnecting.</p>
            </div>
          </div>
          <details className={styles.thread}>
            <summary className={styles.disclosure}>
              <ChevronDown size={16} aria-hidden="true" /> View follow-up from Codex
            </summary>
            <div className={styles.reply}>
              <span className={styles.agentAvatar} aria-hidden="true">
                C
              </span>
              <div>
                <strong>Codex · Field Notes</strong>
                <p>Added the two-note check to the release checklist.</p>
              </div>
            </div>
          </details>
        </section>

        <footer className={styles.storyFooter}>
          <div>
            <h2>Try it with your agent</h2>
            <p>Save the test result and the decision in the same thread.</p>
          </div>
          <a href="https://github.com/mateonunez/opentimeline#quick-start">
            Local quick start <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </footer>
      </article>
    </div>
  );
}
