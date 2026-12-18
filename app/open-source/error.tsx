'use client';

import Link from 'next/link';
import personal from '@/lib/config/personal';

export default function OpenSourceError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="py-20">
      <h1 className="folio-title">The projects didn’t load.</h1>
      <p className="my-5">
        You can still{' '}
        <a className="folio-link" href={`https://github.com/${personal.social.github}`}>
          find my work on GitHub
        </a>
        .
      </p>
      <div className="flex flex-wrap items-center gap-6">
        <button type="button" className="folio-button" onClick={reset}>
          Try again
        </button>
        <Link className="folio-link" href="/">
          Go home
        </Link>
      </div>
      {error.digest && <p className="folio-label mt-6">Error ID {error.digest}</p>}
    </div>
  );
}
