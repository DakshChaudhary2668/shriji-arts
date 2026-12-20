export function PageLoading() {
  return (
    <div className="container section" role="status" aria-label="Loading page">
      <div className="skeleton-loader" />
      <span className="visually-hidden">Loading Shriji Art…</span>
    </div>
  );
}
