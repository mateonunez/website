'use client';

import { ArrowUpRight, GitFork, Search, Star } from 'lucide-react';
import { useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShareButton } from '@/components/ui/share-button';
import { useGithubProfile } from '@/hooks/use-github';
import { trackContent, trackExternalLink } from '@/lib/analytics';
import personal from '@/lib/config/personal';
import { formatDate, getTimeAgo } from '@/lib/helpers/date';
import type { NormalizedGitHubRepository } from '@/types/github';
import type { ShareableRepository } from '@/types/sharing';
import { RepositoriesShowcaseSkeleton } from './repositories-showcase.skeleton';

const featured = new Map<string, string>(personal.projects.slice(0, 3).map(({ slug, text }) => [slug, text]));

function Repository({ repo }: { repo: NormalizedGitHubRepository }) {
  const description = featured.get(repo.name) ?? repo.description;
  const content: ShareableRepository = {
    type: 'repository',
    url: repo.url,
    title: repo.name,
    description: description ?? undefined,
    tags: repo.language ? [repo.language] : undefined,
    stars: repo.stars,
    forks: repo.forks,
    language: repo.language ?? undefined,
    githubUrl: repo.url,
  };

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 border-b py-5 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-x-8">
      <div className="[overflow-wrap:anywhere]">
        <a
          className="font-display text-xl font-bold tracking-tight hover:underline underline-offset-4 sm:text-2xl"
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackContent.repositoryViewed(repo.name);
            trackExternalLink.clicked(repo.url, 'github', `repository_${repo.name}`);
          }}
        >
          {repo.name}
          <ArrowUpRight aria-hidden size={17} className="ml-1 inline align-baseline text-primary" />
        </a>
        {description && <p className="mt-1 max-w-prose leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      <div className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground tabular-nums md:col-span-1 md:justify-end">
        {repo.language && (
          <span className="inline-flex items-center gap-2">
            <span
              className="size-2 rounded-full bg-muted-foreground"
              style={{ backgroundColor: repo.languageColor || undefined }}
            />
            {repo.language}
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Star size={15} aria-hidden />
          {repo.stars} <span className="sr-only">stars</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork size={15} aria-hidden />
          {repo.forks} <span className="sr-only">forks</span>
        </span>
        <time dateTime={repo.pushedAt} title={formatDate(repo.pushedAt)} className="md:min-w-18 md:text-right">
          {getTimeAgo(repo.pushedAt)}
        </time>
      </div>
      <ShareButton
        content={content}
        className="col-start-2 row-start-1 md:col-start-3"
        tooltipText={`Share ${repo.name}`}
      />
    </li>
  );
}

export function RepositoriesShowcase({ limit }: { limit?: number }) {
  const { profile, isLoading, error } = useGithubProfile();
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('all');
  const [sort, setSort] = useState('recent');

  if (isLoading) return <RepositoriesShowcaseSkeleton />;
  const repositories = profile?.repositories;
  if (error || !repositories?.length) {
    return (
      <p role="status" className="border-t py-6">
        {error || !repositories ? 'The repository list didn’t load.' : 'No public repositories to show.'}{' '}
        <a className="folio-link" href={`https://github.com/${personal.social.github}?tab=repositories`}>
          View on GitHub
        </a>
      </p>
    );
  }

  const languages = [...new Set(repositories.map((repo) => repo.language).filter((value) => value != null))].sort();
  const term = query.trim().toLowerCase();
  const matches = repositories
    .filter(
      (repo) =>
        (language === 'all' || repo.language === language) &&
        (repo.name.toLowerCase().includes(term) ||
          repo.description?.toLowerCase().includes(term) ||
          featured.get(repo.name)?.toLowerCase().includes(term)),
    )
    .sort((a, b) => {
      switch (sort) {
        case 'stars':
          return b.stars - a.stars;
        case 'forks':
          return b.forks - a.forks;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return Date.parse(b.pushedAt) - Date.parse(a.pushedAt);
      }
    });

  return (
    <>
      {!limit && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-[minmax(0,1fr)_12rem_12rem]">
            <div className="relative sm:col-span-2 md:col-span-1">
              <Search size={17} aria-hidden className="absolute left-3 top-3.5 text-muted-foreground" />
              <Input
                ref={search}
                type="search"
                aria-label="Search repositories"
                placeholder="Search repositories…"
                className="h-11 pl-10"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger aria-label="Filter by language" className="h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All languages</SelectItem>
                {languages.map((value) => (
                  <SelectItem key={value} value={value}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger aria-label="Sort projects" className="h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Recently updated</SelectItem>
                <SelectItem value="stars">Most stars</SelectItem>
                <SelectItem value="forks">Most forks</SelectItem>
                <SelectItem value="name">Name (A–Z)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="my-4 flex min-h-10 items-center justify-between gap-3">
            <p role="status" className="folio-label">
              {matches.length} of {repositories.length} repositories
            </p>
            {(query || language !== 'all') && (
              <button
                type="button"
                className="folio-link shrink-0 cursor-pointer py-2 text-sm"
                onClick={() => {
                  setLanguage('all');
                  setQuery('');
                  search.current?.focus();
                }}
              >
                Clear filters
              </button>
            )}
          </div>
        </>
      )}
      {matches.length === 0 ? (
        <p className="border-t py-6">No matches. Try a different name or language.</p>
      ) : (
        <ul className="border-t">
          {matches.slice(0, limit).map((repo) => (
            <Repository key={repo.url} repo={repo} />
          ))}
        </ul>
      )}
    </>
  );
}
