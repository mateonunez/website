'use client';

import { ArrowUpRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useSpotifyTop } from '@/hooks/use-spotify-top';

export function TopArtists() {
  const {
    data: { artists },
    isLoading,
    isError,
  } = useSpotifyTop();
  return (
    <section>
      <h3 className="folio-label mb-2">Top artists</h3>
      {!artists.length && (
        <p className="text-muted-foreground">
          {isLoading ? 'Loading artists…' : isError ? 'Spotify couldn’t load the artists.' : 'No top artists yet.'}
        </p>
      )}
      <ol className="divide-y">
        {artists.map((artist, i) => (
          <li key={artist.id}>
            <a
              href={artist.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 py-3 md:gap-4"
            >
              <span className="folio-label">{String(i + 1).padStart(2, '0')}</span>
              <Avatar className="size-13">
                <AvatarImage src={artist.image} alt="" className="object-cover" />
                <AvatarFallback>{artist.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold group-hover:underline" title={artist.name}>
                  {artist.name}
                </span>
                {artist.genres?.length > 0 && (
                  <span className="block truncate text-sm text-muted-foreground" title={artist.genres.join(', ')}>
                    {artist.genres.join(' · ')}
                  </span>
                )}
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
