'use client';

import dynamic from 'next/dynamic';
import { RepositoriesShowcaseSkeleton } from './repositories-showcase.skeleton';

export default dynamic(() => import('./repositories-showcase').then((mod) => mod.RepositoriesShowcase), {
  loading: () => <RepositoriesShowcaseSkeleton />,
  ssr: false,
});
