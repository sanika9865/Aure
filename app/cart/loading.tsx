export default function CartLoading() {
  return (
    <main className="cartLoading" aria-label="Loading shopping bag">
      <div className="skeleton loadingNav" />
      <div className="cartLoadingInner">
        <div>
          <div className="skeleton loadingLine short" />
          <div className="skeleton cartLoadingTitle" />
          {Array.from({ length: 3 }).map((_, index) => (
            <div className="cartLoadingRow" key={index}>
              <div className="skeleton" />
              <div>
                <div className="skeleton loadingLine" />
                <div className="skeleton loadingLine short" />
              </div>
            </div>
          ))}
        </div>
        <div className="skeleton cartLoadingSummary" />
      </div>
    </main>
  );
}
