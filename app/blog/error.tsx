'use client';

import Link from 'next/link';

export default function BlogError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="folio py-16">
      <h1 className="folio-title">The page didn’t load.</h1>
      {error.digest && <p className="folio-label mt-2">Error ID {error.digest}</p>}
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button type="button" className="folio-button" onClick={reset}>
          Try again
        </button>
        <Link className="folio-link" href="/">
          Go home
        </Link>
      </div>
    </div>
  );
}
