import { RepositoriesShowcaseSkeleton } from '@/components/mate/open-source/repositories-showcase.skeleton';

export default function OpenSourceLoading() {
  return (
    <>
      <p className="folio-label py-16">Loading open source projects…</p>
      <RepositoriesShowcaseSkeleton />
    </>
  );
}
