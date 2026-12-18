import type { LastActivitiesData, NormalizedGitHubUser } from '@/types/github';
import type { NormalizedCurrentlyPlaying, NormalizedRecentlyPlayed, TopArtist, TopTrack } from '@/types/spotify';

export type SpotifyData = {
  data: {
    currentlyPlaying: NormalizedCurrentlyPlaying | null;
    recentlyPlayed: NormalizedRecentlyPlayed[] | null;
    topTracks: TopTrack[];
    topArtists: TopArtist[];
  } | null;
};
export type GitHubData = {
  data: {
    profile: NormalizedGitHubUser | null;
    activities: LastActivitiesData | null;
  } | null;
};

export type DataSourceMap = {
  spotify: SpotifyData;
  github: GitHubData;
};

export type DataSourceType = keyof DataSourceMap;

export type DataSources = {
  [K in DataSourceType]: DataSourceMap[K];
};

export interface TerminalTools {
  clearLines: () => void;
}
