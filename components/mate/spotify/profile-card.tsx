'use client';

import { ArrowUpRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useSpotifyProfile } from '@/hooks/use-spotify-profile';
import { getSocialLinkUrl } from '@/lib/config/social';

export function SpotifyProfileCard() {
  const { data } = useSpotifyProfile();
  return (
    <a
      href={data?.url || getSocialLinkUrl('Spotify')}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-w-0 max-w-full items-center gap-3"
    >
      {data && (
        <Avatar className="size-11">
          <AvatarImage src={data.avatar ?? undefined} alt="" className="object-cover" />
          <AvatarFallback>{data.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
      )}
      <span className="min-w-0">
        <span className="block truncate font-medium group-hover:underline">
          {data ? `${data.name} on Spotify` : 'My Spotify profile'}
        </span>
        {data && (
          <span className="block text-sm text-muted-foreground">
            {data.followers.toLocaleString()} followers{data.country && ` · ${data.country}`}
          </span>
        )}
      </span>
      <ArrowUpRight className="size-4 shrink-0" />
    </a>
  );
}
