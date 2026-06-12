export default function GlobalLoading() {
  return (
    <main className="globalLoading" aria-label="Loading Aure">
      <div className="skeleton loadingAnnouncement" />
      <div className="skeleton loadingNav" />
      <div className="skeleton loadingHero" />
      <div className="loadingProducts">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index}>
            <div className="skeleton loadingProductImage" />
            <div className="skeleton loadingLine" />
            <div className="skeleton loadingLine short" />
          </div>
        ))}
      </div>
    </main>
  );
}
