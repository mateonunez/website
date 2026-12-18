import { PlaylistsCarouselSkeleton } from '@/components/mate/spotify/playlists-carousel.skeleton';

export default function SpotifyLoading() {
  return (
    <div className="folio" aria-busy="true">
      <div className="my-12 grid items-center gap-8 md:grid-cols-2">
        <h1 className="folio-title">Music</h1>
        <div className="aspect-[3/2] bg-muted motion-safe:animate-pulse" />
      </div>
      <PlaylistsCarouselSkeleton />
    </div>
  );
}
