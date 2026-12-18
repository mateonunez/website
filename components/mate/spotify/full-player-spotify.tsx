'use client';

import { Music } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { ShareButton } from '@/components/ui/share-button';
import { trackContent, trackExternalLink } from '@/lib/analytics';
import { formatDuration } from '@/lib/helpers/date';
import type { ShareableTrack } from '@/types/sharing';
import type { NormalizedCurrentlyPlaying } from '@/types/spotify';

interface FullPlayerProps {
  currentlyPlaying: NormalizedCurrentlyPlaying;
  progress: number;
  simulatedTime: number;
}

export function FullPlayer({ currentlyPlaying, progress, simulatedTime }: FullPlayerProps) {
  const { title, artist, album, thumbnail, url, duration } = currentlyPlaying;
  return (
    <section className="@container flex flex-wrap items-center gap-[min(4vw,1rem)] border-t py-6 md:gap-6">
      <Avatar className="size-[min(18vw,4rem)] rounded-none @xl:size-24">
        <AvatarImage src={thumbnail} alt={album ?? ''} className="object-cover" />
        <AvatarFallback className="rounded-none">
          <Music />
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        <h2 className="folio-label flex items-center gap-2">
          <span className="size-2 rounded-full bg-primary" />
          Now playing
        </h2>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block text-lg font-semibold tracking-tight hover:underline @xl:text-2xl"
          title={title}
          onClick={() => {
            if (title && url) {
              trackContent.nowPlayingViewed(title);
              trackExternalLink.clicked(url, 'spotify', `track_${title}`);
            }
          }}
        >
          {title}
        </a>
        <p className="text-sm text-muted-foreground" title={album}>
          {artist}
          {album && ` · ${album}`}
        </p>
      </div>
      {duration > 0 && (
        <div className="order-last w-full @xl:order-none @xl:w-1/3">
          <Progress value={progress} aria-label="Track progress" className="h-1" />
          <div className="mt-2 flex justify-between font-mono text-sm text-muted-foreground">
            <span>{formatDuration(simulatedTime)}</span>
            <span>{formatDuration(duration)}</span>
          </div>
        </div>
      )}
      {title && url && (
        <ShareButton
          content={
            {
              type: 'track',
              url,
              title,
              description: [artist, album].filter(Boolean).join(' · '),
              image: thumbnail,
              artist,
              album,
              spotifyUrl: url,
              duration,
            } as ShareableTrack
          }
          tooltipText={`Share ${title}`}
        />
      )}
    </section>
  );
}
