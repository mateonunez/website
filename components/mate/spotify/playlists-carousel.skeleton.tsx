export function PlaylistsCarouselSkeleton() {
  return (
    <div className="folio-section" aria-busy="true">
      <h2 className="folio-title">Playlists</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 motion-safe:animate-pulse sm:grid-cols-3 lg:grid-cols-5">
        {[1, 2, 3, 4, 5].map((id) => (
          <div
            key={id}
            className="aspect-square bg-muted max-sm:[&:nth-child(n+3)]:hidden max-lg:[&:nth-child(n+4)]:hidden"
          />
        ))}
      </div>
    </div>
  );
}
