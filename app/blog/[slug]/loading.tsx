import { ArticlePreviewSkeleton } from '@/components/mate/article-preview.skeleton';

export default function ArticleLoading() {
  return (
    <div className="mx-auto w-[90%] max-w-3xl space-y-8 py-12" aria-busy="true">
      <p className="folio-label" role="status">
        Loading article…
      </p>
      <ArticlePreviewSkeleton />
    </div>
  );
}
