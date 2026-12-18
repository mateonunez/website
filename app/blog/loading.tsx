import { ArticlePreviewSkeleton } from '@/components/mate/article-preview.skeleton';

export default function BlogLoading() {
  return (
    <div className="folio space-y-8 pt-12" aria-busy="true">
      <p className="folio-label" role="status">
        Loading articles…
      </p>
      <ArticlePreviewSkeleton />
      <ArticlePreviewSkeleton />
      <ArticlePreviewSkeleton />
    </div>
  );
}
