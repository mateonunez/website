'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGithubProfile } from '@/hooks/use-github';
import personal from '@/lib/config/personal';
import { GitHubCommunitySkeleton } from './github-community.skeleton';

const pageSize = 10;

export function GitHubCommunity() {
  const { profile, isLoading, error } = useGithubProfile();
  const [visibleSponsors, setVisibleSponsors] = useState(pageSize);
  const [visibleFollowers, setVisibleFollowers] = useState(pageSize);
  if (isLoading) return <GitHubCommunitySkeleton />;
  if (error || !profile) {
    return (
      <p>
        The community list didn’t load.{' '}
        <a className="folio-link" href={`https://github.com/${personal.social.github}`}>
          View on GitHub
        </a>
      </p>
    );
  }

  const { sponsors, followers, url } = profile;
  const triggerClass =
    'min-h-10 whitespace-normal rounded-none border-b-2 border-transparent px-0 data-[state=active]:shadow-none data-[state=active]:border-primary';
  return (
    <Tabs defaultValue={sponsors.length ? 'sponsors' : 'followers'}>
      <TabsList
        aria-label="GitHub community"
        className="w-full flex-wrap justify-start gap-x-5 gap-y-1 rounded-none border-b bg-transparent p-0 h-auto"
      >
        <TabsTrigger value="sponsors" className={triggerClass}>
          Sponsors ({sponsors.length})
        </TabsTrigger>
        <TabsTrigger value="followers" className={triggerClass}>
          Followers ({followers.length}
          {followers.length === 100 ? '+' : ''})
        </TabsTrigger>
      </TabsList>
      <TabsContent value="sponsors" className="space-y-5">
        {sponsors.length === 0 && <p className="text-muted-foreground">No public sponsors yet.</p>}
        {sponsors.slice(0, visibleSponsors).map((sponsor) => (
          <a
            key={sponsor.login}
            href={sponsor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 [overflow-wrap:anywhere]"
          >
            <Avatar className="size-11">
              <AvatarImage src={sponsor.avatar} alt="" />
              <AvatarFallback>{sponsor.login[0].toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <span className="font-semibold group-hover:underline underline-offset-4">{sponsor.login}</span>
              {sponsor.bio && <p className="text-sm text-muted-foreground">{sponsor.bio}</p>}
            </div>
          </a>
        ))}
        <div className="flex flex-wrap items-center gap-5">
          {visibleSponsors < sponsors.length && (
            <button
              className="folio-link"
              type="button"
              onClick={() => setVisibleSponsors((count) => count + pageSize)}
            >
              Load more sponsors
            </button>
          )}
          <a className="folio-link" href={`https://github.com/sponsors/${personal.social.github}`}>
            Become a sponsor
          </a>
        </div>
      </TabsContent>
      <TabsContent value="followers" className="space-y-6">
        {followers.length === 0 && <p className="text-muted-foreground">No followers to show.</p>}
        <div className="mt-3 grid grid-cols-2 gap-3">
          {followers.slice(0, visibleFollowers).map((follower) => (
            <a
              key={follower.username}
              href={follower.url}
              target="_blank"
              rel="noopener noreferrer"
              title={follower.username}
              className="flex items-center gap-2 hover:underline underline-offset-4"
            >
              <Avatar>
                <AvatarImage src={follower.avatar} alt="" />
                <AvatarFallback>{follower.username[0].toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className="truncate text-sm">{follower.username}</span>
            </a>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-5">
          {visibleFollowers < followers.length && (
            <button
              className="folio-link"
              type="button"
              onClick={() => setVisibleFollowers((count) => count + pageSize)}
            >
              Load more followers
            </button>
          )}
          <a className="folio-link" href={`${url}?tab=followers`}>
            All followers
          </a>
        </div>
      </TabsContent>
    </Tabs>
  );
}
