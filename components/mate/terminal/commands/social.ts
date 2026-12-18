import type { LastActivitiesData, NormalizedGitHubUser } from '@/types/github';
import type { NormalizedCurrentlyPlaying, NormalizedRecentlyPlayed, TopData } from '@/types/spotify';
import type { Command } from '../types/commands';
import { formatDuration } from '../utils/formatting';

async function read<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(path, { signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]) });
  if (!response.ok) throw new Error('Unavailable');
  const data = await response.json();
  if (!data || data.unavailable || data.error) throw new Error('Unavailable');
  return data;
}

export const githubCommunityCommand: Command = {
  name: 'github-community',
  description: 'GitHub sponsors & followers',
  handler: async (signal) => {
    const { sponsors, followers, url } = await read<NormalizedGitHubUser>('/api/open-source/profile', signal);
    return [
      `Sponsors (${sponsors.length})`,
      ...sponsors.slice(0, 3).map((s) => `  - ${s.login}${s.bio ? ` (${s.bio})` : ''}`),
      `Followers: ${followers.length}+`,
      url,
    ].join('\n');
  },
  aliases: ['community', 'gh', 'github', 'sponsors'],
};

export const nowPlayingCommand: Command = {
  name: 'now-playing',
  description: 'What I’m listening to',
  handler: async (signal) => {
    const track = await read<NormalizedCurrentlyPlaying>('/api/spotify/currently-listening', signal);
    if (track.isPlaying === false) return 'Nothing playing right now. Try recent-tracks.';
    if (!track.title || !track.artist) throw new Error('Missing track');
    const name = `${track.title} — ${track.artist}`;
    return track.url
      ? { links: [{ name, description: track.album, href: track.url }] }
      : [name, track.album].filter(Boolean).join('\n');
  },
  aliases: ['music', 'spotify', 'np', 'playing'],
};

export const recentTracksCommand: Command = {
  name: 'recent-tracks',
  description: 'Last five tracks',
  handler: async (signal) => {
    const tracks = await read<NormalizedRecentlyPlayed[]>('/api/spotify/recently-played', signal);
    if (!Array.isArray(tracks)) throw new Error('Missing tracks');
    if (!tracks.length) return 'No recent tracks.';
    return {
      links: tracks.slice(0, 5).map((track) => ({
        name: `${track.title} — ${track.artist}`,
        href: track.url,
        description: `${formatDuration(track.duration)} · ${new Date(track.playedAt).toLocaleString()}`,
      })),
    };
  },
  aliases: ['recently-played', 'rp', 'history'],
};

export const spotifyTopCommand: Command = {
  name: 'spotify-top',
  description: 'Top tracks & artists',
  handler: async (signal) => {
    const { tracks, artists } = await read<TopData>('/api/spotify/top', signal);
    const links = [
      ...tracks.slice(0, 5).map((track) => ({ name: track.title, description: track.artist, href: track.url })),
      ...artists.slice(0, 5).map((artist) => ({
        name: artist.name,
        description: artist.genres?.slice(0, 2).join(', ') || 'Artist',
        href: artist.url,
      })),
    ];
    return links.length ? { links } : 'No top tracks or artists yet.';
  },
  aliases: ['top-spotify', 'top', 'favorites', 'best'],
};

export const githubActivityCommand: Command = {
  name: 'github-activity',
  description: 'Recent GitHub activity',
  handler: async (signal) => {
    const { activities } = await read<LastActivitiesData>('/api/open-source/last-activities', signal);
    if (!Array.isArray(activities)) throw new Error('Missing activity');
    if (!activities.length) return 'No recent activity.';
    return activities
      .slice(0, 5)
      .map((activity) => {
        const date = new Date(activity.date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
        return `${activity.title}\n${activity.repo.fullName} · ${date}`;
      })
      .join('\n\n');
  },
  aliases: ['last-activity', 'activity', 'recent', 'contributions'],
};

export const socialCommands: Command[] = [
  githubCommunityCommand,
  nowPlayingCommand,
  recentTracksCommand,
  spotifyTopCommand,
  githubActivityCommand,
];
