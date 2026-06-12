export default function ProductLoading() {
  return (
    <main className="productLoading">
      <div className="skeleton headerSkeleton" />
      <div className="productLoadingGrid">
        <div className="skeleton imageSkeleton" />
        <div className="loadingCopy">
          <div className="skeleton line short" />
          <div className="skeleton titleSkeleton" />
          <div className="skeleton line" />
          <div className="skeleton line" />
          <div className="skeleton buttonSkeleton" />
        </div>
      </div>
    </main>
  );
}
