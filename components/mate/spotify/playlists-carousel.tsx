'use client';

import { Music } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
      <Carousel aria-label="Spotify playlists" opts={{ align: 'start' }}>
        <div className="mb-6 flex items-center justify-between gap-2">
          <h2 className="folio-title">
            Playlists {playlists.length > 0 && <sup className="folio-label">{playlists.length}</sup>}
          </h2>
          {playlists.length > 1 && (
            <div className="flex shrink-0 gap-2">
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
          {playlists.map((playlist) => (
            <CarouselItem key={playlist.id} className="basis-2/3 sm:basis-1/3 lg:basis-1/5">
              <a
                href={playlist.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                onClick={() => {
                  trackContent.playlistViewed(playlist.name);
                  trackExternalLink.clicked(playlist.url, 'spotify', `playlist_${playlist.name}`);
                }}
              >
                <Avatar className="aspect-square size-auto w-full rounded-none">
                  <AvatarImage src={playlist.cover ?? undefined} alt="" className="object-cover" />
                  <AvatarFallback className="rounded-none">
                    <Music />
                  </AvatarFallback>
                </Avatar>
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
