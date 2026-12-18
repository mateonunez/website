import { Skeleton } from '@/components/ui/skeleton';

export function RepositoriesShowcaseSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading repositories…</span>
      {[1, 2, 3, 4].map((row) => (
        <div key={row} className="border-t py-6 space-y-3">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}
