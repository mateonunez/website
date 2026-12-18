'use client';

import { AlertCircle } from 'lucide-react';
import { CompactPlayer } from './compact-player-spotify';
import { FullPlayer } from './full-player-spotify';
import { useSpotifyPlayer } from './hooks/use-spotify-player';
import { NotPlayingState } from './now-playing-state';

type SpotifyPlayerProps = {
  variant?: 'full' | 'compact';
};

export function SpotifyPlayer({ variant = 'full' }: SpotifyPlayerProps) {
  const { mounted, currentlyPlaying, progress, simulatedTime, url, isError, isLoading } = useSpotifyPlayer();

  if (!mounted || (isLoading && !currentlyPlaying?.isPlaying)) {
    return (
      <p className="border-t py-6 text-muted-foreground" aria-busy="true">
        Checking Spotify…
      </p>
    );
  }

  const trackAnnouncement = currentlyPlaying?.isPlaying
    ? `Now playing: ${currentlyPlaying.title} by ${currentlyPlaying.artist}`
    : 'Spotify: Not playing';

  if (isError && !currentlyPlaying?.isPlaying) {
    return (
      <p className="flex items-center gap-2 border-t py-6 text-muted-foreground">
        <AlertCircle className="size-4 shrink-0" />
        Spotify couldn’t load the current track.
      </p>
    );
  }

  if (!currentlyPlaying?.isPlaying) {
    return (
      <>
        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {trackAnnouncement}
        </div>
        <NotPlayingState variant={variant} url={url} />
      </>
    );
  }

  if (variant === 'full') {
    return (
      <>
        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {trackAnnouncement}
        </div>
        <FullPlayer currentlyPlaying={currentlyPlaying} progress={progress} simulatedTime={simulatedTime} />
      </>
    );
  }

  return (
    <>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {trackAnnouncement}
      </div>
      <CompactPlayer currentlyPlaying={currentlyPlaying} progress={progress} simulatedTime={simulatedTime} url={url} />
    </>
  );
}
