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
  description: `What ${meta.author.name} is listening to on Spotify. Browse playlists, recent plays and the artists and tracks on repeat this month.`,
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
        intro="I could tell you I listen to a bit of everything. In 2022 I hooked this site up to Spotify, so you can check."
      >
        <SpotifyProfileCard />
        <Link href="/blog/consuming-spotify-apis" className="folio-link">
          How I built this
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
