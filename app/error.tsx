'use client';

import Link from 'next/link';
import { Cover } from '@/components/mate/cover';

export default function RootError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="folio">
      <Cover
        title="Something broke"
        image="lost"
        alt="Two cats looking for their way home."
        intro="This page didn’t load. Give it another try."
      >
        <button className="folio-button" type="button" onClick={reset}>
          Try again
        </button>
        <Link href="/" className="folio-link">
          Back home
        </Link>
        {error.digest && <p className="folio-label">Error {error.digest}</p>}
      </Cover>
    </div>
  );
}
