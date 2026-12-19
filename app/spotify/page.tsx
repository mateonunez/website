import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Cover } from '@/components/mate/cover';
import { PlaylistsCarouselSkeleton } from '@/components/mate/spotify/playlists-carousel.skeleton';
import { SpotifyProfileCard } from '@/components/mate/spotify/profile-card';
import { RecentlyPlayed } from '@/components/mate/spotify/recently-played';
import { SpotifyPlayer } from '@/components/mate/spotify/spotify-player';
import { TopArtists } from '@/components/mate/spotify/top-artists';
import { TopTracks } from '@/components/mate/spotify/top-tracks';
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema';
import meta from '@/lib/config/metadata';
import { getPageMetadata } from '@/lib/seo/share-metadata';

const PlaylistsCarousel = dynamic(
  () => import('@/components/mate/spotify/playlists-carousel').then((mod) => mod.PlaylistsCarousel),
  { loading: () => <PlaylistsCarouselSkeleton /> },
);

export const metadata: Metadata = getPageMetadata('/spotify', {
  title: 'Music',
  description:
    'Listen along on Spotify. Explore my playlists, the last song I played and the artists I keep coming back to.',
  keywords: [...meta.keywords, 'spotify', 'music', 'playlists', 'artists', 'tracks'],
});

export default function SpotifyPage() {
  return (
    <div className="folio">
      <BreadcrumbSchema items={[{ name: 'Music', href: '/spotify' }]} />
      <Cover
        title="Music"
        image="music"
        alt="A white paw reaches for the turntable as a vinyl record spins above the rooftops of Milan."
        intro="I could tell you I listen to a bit of everything. Or you could put on the last song I played."
      >
        <SpotifyProfileCard />
        <Link href="/blog/consuming-spotify-apis" className="folio-link">
          How I connected Spotify to this site
        </Link>
      </Cover>
      <SpotifyPlayer />
      <PlaylistsCarousel />
      <section className="folio-section">
        <h2 id="on-repeat" tabIndex={-1} className="folio-title">
          On repeat this month
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-14">
          <TopTracks />
          <TopArtists />
        </div>
      </section>
      <RecentlyPlayed />
    </div>
  );
}
