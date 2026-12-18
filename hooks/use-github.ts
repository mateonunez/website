'use client';

import useSWR from 'swr';
import { useUI } from '@/components/providers/ui-provider';

export function useGithubProfile() {
  const { setGithubProfile, githubProfile } = useUI();
  const { error, isLoading } = useSWR('/api/open-source/profile', {
    fetcher: async (url: string) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch GitHub profile');
      const data = await res.json();
      if (!Array.isArray(data?.repositories) || !Array.isArray(data?.followers) || !Array.isArray(data?.sponsors)) {
        throw new Error('Invalid GitHub profile');
      }
      setGithubProfile(data);
      return data;
    },
    refreshInterval: 10 * 60 * 1000,
  });

  return { profile: githubProfile, error, isLoading };
}

export function useGithubActivities() {
  const { setLastActivities, lastActivities } = useUI();
  const { error, isLoading } = useSWR('/api/open-source/last-activities', {
    fetcher: async (url: string) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch GitHub activities');
      const data = await res.json();
      if (!Array.isArray(data?.activities)) throw new Error('Invalid GitHub activities');
      setLastActivities(data);
      return data;
    },
    refreshInterval: 5 * 60 * 1000,
  });

  return { activities: lastActivities, error, isLoading };
}

export function useGithub() {
  const { profile } = useGithubProfile();
  const { activities } = useGithubActivities();
  return { data: { profile, activities } };
}
