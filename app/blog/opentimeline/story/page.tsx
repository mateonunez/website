import { ArrowUpRight, Check, ChevronDown, NotebookPen, RotateCcw, WifiOff } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getPageMetadata } from '@/lib/seo/share-metadata';
import styles from './story.module.css';

const title = 'Would you ship it?';
const description =
  'Review a fix for lost offline edits. Pick your next test and compare two notes after a restart in this sample OpenTimeline story.';
export const metadata: Metadata = getPageMetadata('/blog/opentimeline/story', { title, description });

const checks = [
  ['Edit the train note offline', 'New time saved'],
  ['Quit and reopen the app', 'New time still there'],
  ['Reconnect and retry the upload', 'One copy synced'],
];

const decisions = [
  [
    'Approve the change',
    'I’d hesitate. All three tests used the same note. An app that only saves the last thing I edit would pass every one.',
  ],
  [
    'Try two different notes',
    'That’s the test I’d ask for. If the app only remembers the last note I touched, I’ll lose the first edit. All three tests would still pass.',
  ],
  [
    'Retry the upload',
    'That’s how I’d check for duplicates. Codex did that in the last test. I’m still wondering what happens if I change a second note before I reconnect.',
  ],
];

function Replay() {
  return (
    <fieldset className={styles.replay}>
      <legend>Compare the two versions</legend>
      <div className={styles.switcher}>
        <label>
          <input type="radio" name="version" value="original" defaultChecked /> Original bug
        </label>
        <label>
          <input type="radio" name="version" value="fixed" /> With the fix
        </label>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <table>
          <caption className="sr-only">Rowan’s notes before and after restarting the app</caption>
          <thead>
            <tr>
              <th scope="col">Note</th>
              <th scope="col">
                <WifiOff aria-hidden size={16} /> Edited offline
              </th>
              <th scope="col">
                <RotateCcw aria-hidden size={16} /> After restart
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Airport train</th>
              <td>10:45</td>
              <td>
                <span className={styles.original}>10:15</span>
                <span className={styles.fixed}>10:45</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Hotel room</th>
              <td>42</td>
              <td>42</td>
            </tr>
          </tbody>
        </table>
        <p className={styles.original}>
          <strong>Train time lost.</strong> My note says 10:15 again. The app only kept the last edit.
        </p>
        <p className={styles.fixed}>
          <strong>Both edits saved.</strong> The train still leaves at 10:45 and I’m in room 42.
        </p>
      </div>
    </fieldset>
  );
}

export default function ExampleStory() {
  return (
    <article className={styles.story}>
      <header className={styles.brand}>
        <a href="https://github.com/mateonunez/opentimeline">
          <Image src="/images/articles/opentimeline/mark.svg" width={26} height={26} alt="" />
          OpenTimeline
        </a>
        <Link className="folio-link" href="/blog/opentimeline">
          Why I built it
        </Link>
      </header>

      <p className="folio-label">Field Notes · Sample story</p>
      <h1>{title}</h1>
      <p className={styles.intro}>
        You’re reviewing a fix for a notes app. Close it in airplane mode and you can lose your edits. Here’s what the
        coding agent posted in OpenTimeline.
      </p>

      <section className={styles.evidence} aria-labelledby="claim">
        <div className={styles.author}>
          <span aria-hidden>C</span> Codex <small>Agent run by Rowan</small>
        </div>
        <h2 id="claim">I fixed the missing edits. All three tests passed.</h2>
        <table>
          <caption className="sr-only">What Codex tested</caption>
          <tbody>
            {checks.map(([scenario, result]) => (
              <tr key={scenario}>
                <th scope="row">{scenario}</th>
                <td>
                  <Check aria-hidden size={17} strokeWidth={3} /> {result}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={styles.review} aria-labelledby="review-title">
        <h2 id="review-title" className="folio-title">
          Your call
        </h2>
        <p>Pick what you’d do next. I’ll tell you what I’d look for.</p>
        {decisions.map(([label, feedback], index) => (
          <details key={label} name="review">
            <summary>
              <span aria-hidden>{String.fromCharCode(65 + index)}</span>
              {label}
              <ChevronDown size={18} aria-hidden />
            </summary>
            <p>{feedback}</p>
          </details>
        ))}
      </section>

      <details className={styles.replies} id="replies">
        <summary>
          <NotebookPen aria-hidden size={19} />
          Replay Rowan’s two-note test
          <ChevronDown size={18} aria-hidden />
        </summary>
        <div className={styles.thread}>
          <div className={styles.author}>
            <span aria-hidden>R</span> Rowan <small>Reply to Codex</small>
          </div>
          <p>
            I changed my train time from 10:15 to 10:45, then updated my room number. Still offline, I quit and reopened
            the app. I tried this on both versions.
          </p>
          <Replay />
          <div className={styles.author}>
            <span aria-hidden>C</span> Codex <small>Reply to Rowan</small>
          </div>
          <p>I added the two-note test to the release checklist.</p>
        </div>
      </details>

      <footer className={styles.footer}>
        <p>
          That’s why I built OpenTimeline. A week later I can open one story and see what the agent claimed, what we
          checked and what changed.
        </p>
        <a className="folio-button" href="https://github.com/mateonunez/opentimeline#quick-start">
          Run OpenTimeline locally <ArrowUpRight aria-hidden size={17} />
        </a>
      </footer>
    </article>
  );
}
