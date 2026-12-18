'use client';

import { formatDistanceToNow } from 'date-fns';
import { Music } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useSpotifyTop } from '@/hooks/use-spotify-top';
import { formatDuration } from '@/lib/helpers/date';
import type { NormalizedRecentlyPlayed, TopTrack } from '@/types/spotify';

export function TrackList({ tracks }: { tracks: TopTrack[] | NormalizedRecentlyPlayed[] }) {
  return (
    <ol className="divide-y">
      {tracks.map((track, i) => (
        <li key={'playedAt' in track ? track.playedAt : track.id}>
          <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-[min(3vw,0.75rem)] py-3 md:gap-4"
          >
            {!('playedAt' in track) && <span className="folio-label">{String(i + 1).padStart(2, '0')}</span>}
            <Avatar className="size-[min(16vw,3.25rem)] rounded-none">
              <AvatarImage src={track.thumbnail} alt={track.album} className="object-cover" />
              <AvatarFallback className="rounded-none">
                <Music />
              </AvatarFallback>
            </Avatar>
            <span className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-4">
              <span className="block min-w-0 flex-1">
                <span
                  className="block [overflow-wrap:anywhere] font-semibold group-hover:underline"
                  title={track.title}
                >
                  {track.title}
                </span>
                <span className="block [overflow-wrap:anywhere] text-sm text-muted-foreground" title={track.artist}>
                  {track.artist}
                </span>
              </span>
              {'playedAt' in track && (
                <time dateTime={track.playedAt} className="block text-sm text-muted-foreground">
                  {formatDistanceToNow(track.playedAt, { addSuffix: true })}
                </time>
              )}
            </span>
            <span className="folio-label shrink-0 tabular-nums sm:ml-4">{formatDuration(track.duration)}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function TopTracks() {
  const {
    data: { tracks },
    isLoading,
    isError,
  } = useSpotifyTop();
  return (
    <section>
      <h3 className="folio-label mb-2">Top tracks</h3>
      {tracks.length ? (
        <TrackList tracks={tracks} />
      ) : (
        <p className="text-muted-foreground">
          {isLoading ? 'Loading tracks…' : isError ? 'Spotify couldn’t load the tracks.' : 'No top tracks yet.'}
        </p>
      )}
    </section>
  );
}
