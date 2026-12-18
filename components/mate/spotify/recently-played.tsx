'use client';

import { useState } from 'react';
import { useSpotify } from '@/hooks/use-spotify';
import { TrackList } from './top-tracks';

const ITEMS_PER_PAGE = 5;

export function RecentlyPlayed() {
  const [visibleItems, setVisibleItems] = useState(ITEMS_PER_PAGE);
  const {
    data: { recentlyPlayed },
    recentLoading: isLoading,
    recentError: isError,
  } = useSpotify();

  return (
    <section className="folio-section">
      <h2 className="folio-title mb-5">Recently played</h2>
      <div aria-live="polite">
        {recentlyPlayed?.length ? (
          <TrackList tracks={recentlyPlayed.slice(0, visibleItems)} />
        ) : (
          <p className="text-muted-foreground">
            {isLoading
              ? 'Loading listening history…'
              : isError
                ? 'Spotify couldn’t load the listening history.'
                : 'No recent plays yet.'}
          </p>
        )}
      </div>
      {recentlyPlayed && visibleItems < recentlyPlayed.length && (
        <button type="button" className="folio-link mt-5" onClick={() => setVisibleItems((n) => n + ITEMS_PER_PAGE)}>
          Load more tracks
        </button>
      )}
    </section>
  );
}
