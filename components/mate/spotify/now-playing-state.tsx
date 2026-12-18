'use client';

import { Music, Pause, Radio } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';

interface NotPlayingStateProps {
  variant: 'full' | 'compact';
  url: string;
}

export function NotPlayingState({ variant, url }: NotPlayingStateProps) {
  if (variant === 'full') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 border-t py-6">
        <p className="flex items-center gap-2 text-muted-foreground">
          <Pause className="size-4" /> Nothing playing right now.
        </p>
        <Link className="folio-link" href="/blog/still-a-little-space-to-step-away">
          Music on my Mac with Still
        </Link>
      </div>
    );
  }
  return (
    <Card className="relative overflow-hidden bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-0 rounded-none max-w-dvw">
      <CardContent className="p-4">
        <div className="flex items-center space-x-4">
          <Link href={url} className="block shrink-0 group relative">
            <Avatar className="h-16 w-16 rounded-md">
              <AvatarFallback className="rounded-md bg-gradient-to-br from-green-400 to-green-600">
                <Radio className="h-8 w-8 text-white" />
              </AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex flex-1 flex-col space-y-1 overflow-hidden">
            <Link href={url} className="inline-block overflow-hidden text-ellipsis whitespace-nowrap hover:underline">
              <span className="text-sm font-medium leading-none">Not Playing</span>
            </Link>
            <div className="flex items-center gap-2">
              <Music className="h-3 w-3 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Spotify</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
