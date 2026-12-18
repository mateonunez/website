'use client';

import Link from 'next/link';
import { getSocialLinkUrl } from '@/lib/config/social';

export default function SpotifyError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="folio py-20">
      <h1 className="folio-title">The music didn’t load.</h1>
      <p className="mt-4">Try again or open my collection directly on Spotify.</p>
      {error.digest && <p className="folio-label mt-2">Error ID {error.digest}</p>}
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button type="button" className="folio-button" onClick={reset}>
          Try again
        </button>
        <a href={getSocialLinkUrl('Spotify')} className="folio-link">
          Open Spotify
        </a>
        <Link href="/" className="folio-link">
          Go home
        </Link>
      </div>
    </div>
  );
}
