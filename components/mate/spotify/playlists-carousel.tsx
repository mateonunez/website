'use client';

import { Disc3 } from 'lucide-react';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ShareButton } from '@/components/ui/share-button';
import { useSpotifyUserPlaylists } from '@/hooks/use-spotify-user-playlists';
import { trackContent, trackExternalLink } from '@/lib/analytics';
import personal from '@/lib/config/personal';
import type { ShareablePlaylist } from '@/types/sharing';
import { PlaylistsCarouselSkeleton } from './playlists-carousel.skeleton';

export function PlaylistsCarousel() {
  const { data: playlists, isLoading, isError } = useSpotifyUserPlaylists(personal.social.spotify);
  if (isLoading) return <PlaylistsCarouselSkeleton />;

  return (
    <section className="folio-section">
      <Carousel
        aria-label="Spotify playlists"
        opts={{ align: 'start', breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } } }}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h2 className="folio-title">
            Playlists {playlists.length > 0 && <sup className="folio-label">{playlists.length}</sup>}
          </h2>
          {playlists.length > 1 && (
            <div className="flex shrink-0 gap-2">
              <a
                href="#on-repeat"
                className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:right-0 focus:bg-background focus:p-3"
              >
                Skip playlists
              </a>
              <CarouselPrevious className="static size-10 translate-y-0" />
              <CarouselNext className="static size-10 translate-y-0" />
            </div>
          )}
        </div>
        {!playlists.length && (
          <p className="text-muted-foreground">
            {isError ? 'Spotify couldn’t load the playlists.' : 'No public playlists yet.'}
          </p>
        )}
        <CarouselContent>
          {playlists.map((playlist, index) => (
            <CarouselItem
              key={playlist.id}
              aria-label={`${index + 1} of ${playlists.length}`}
              className="basis-2/3 sm:basis-1/3 lg:basis-1/5"
            >
              <a
                href={playlist.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-md"
                onClick={() => {
                  trackContent.playlistViewed(playlist.name);
                  trackExternalLink.clicked(playlist.url, 'spotify', `playlist_${playlist.name}`);
                }}
              >
                <span className="relative grid aspect-square place-items-center overflow-hidden rounded-md bg-accent text-primary">
                  <Disc3 className="size-1/3" aria-hidden />
                  {playlist.cover && (
                    <Image
                      src={playlist.cover}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover"
                      onError={(event) => {
                        event.currentTarget.hidden = true;
                      }}
                    />
                  )}
                </span>
                <span className="mt-3 block truncate font-semibold group-hover:underline" title={playlist.name}>
                  {playlist.name}
                </span>
              </a>
              <div className="flex items-center justify-between gap-1">
                <span className="min-w-0 text-sm text-muted-foreground">
                  <span className="block truncate">{playlist.owner}</span>
                  {playlist.tracks} tracks
                </span>
                <ShareButton
                  content={
                    {
                      type: 'playlist',
                      url: playlist.url,
                      title: playlist.name,
                      description: playlist.description,
                      image: playlist.cover || undefined,
                      owner: playlist.owner,
                      trackCount: playlist.tracks,
                      spotifyUrl: playlist.url,
                    } as ShareablePlaylist
                  }
                  tooltipText={`Share ${playlist.name}`}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
