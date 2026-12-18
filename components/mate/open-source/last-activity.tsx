'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { useGithubActivities } from '@/hooks/use-github';
import personal from '@/lib/config/personal';
import { formatDate, getTimeAgo } from '@/lib/helpers/date';
import { LastActivitySkeleton } from './last-activity.skeleton';

const pageSize = 5;

export function LastActivity() {
  const { activities, isLoading, error } = useGithubActivities();
  const [visible, setVisible] = useState(pageSize);
  const [filter, setFilter] = useState('all');

  if (isLoading) return <LastActivitySkeleton />;
  const events = activities?.activities;
  if (error || !events?.length) {
    return (
      <p>
        {error ? 'The activity feed didn’t load.' : 'No recent public activity.'}{' '}
        <a className="folio-link" href={`https://github.com/${personal.social.github}`}>
          View on GitHub
        </a>
      </p>
    );
  }

  const types = ['all', ...new Set(events.map((event) => event.type))];
  const active = types.includes(filter) ? filter : 'all';
  const filtered = active === 'all' ? events : events.filter((event) => event.type === active);

  return (
    <>
      <fieldset aria-label="Filter GitHub activity" className="flex flex-wrap gap-x-4 gap-y-1">
        {types.map((type) => (
          <button
            type="button"
            key={type}
            className="border-b-2 border-transparent py-2 text-sm capitalize text-muted-foreground cursor-pointer hover:text-foreground aria-pressed:border-primary aria-pressed:text-foreground"
            aria-pressed={active === type}
            onClick={() => {
              setFilter(type);
              setVisible(pageSize);
            }}
          >
            {type.replace('_', ' ')}
          </button>
        ))}
      </fieldset>
      <ul className="divide-y border-y" aria-live="polite">
        {filtered.slice(0, visible).map((event) => (
          <li key={event.id}>
            <a
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block py-4 [overflow-wrap:anywhere]"
            >
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground">
                <span className="capitalize">{event.type.replace('_', ' ')}</span>
                <time dateTime={event.date} title={formatDate(event.date)}>
                  {getTimeAgo(event.date)}
                </time>
              </div>
              <span className="font-semibold group-hover:underline underline-offset-4">
                {event.title} <ArrowUpRight size={15} className="inline" aria-hidden />
              </span>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {event.description || event.repo.fullName}
              </p>
            </a>
          </li>
        ))}
      </ul>
      {visible < filtered.length && (
        <button className="folio-link mt-5" type="button" onClick={() => setVisible((count) => count + pageSize)}>
          Load more activity
        </button>
      )}
    </>
  );
}
