export const LoadingState = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {Array.from({ length: 6 }).map((_, i) => (
      <div
        key={i}
        className="rounded-2xl border border-ink-700 bg-ink-800 p-6 overflow-hidden"
        style={{ animationDelay: `${i * 100}ms` }}
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="h-5 shimmer rounded-lg w-3/4" />
          <div className="h-5 w-5 shimmer rounded-full shrink-0" />
        </div>
        <div className="space-y-2 mb-5">
          <div className="h-3.5 shimmer rounded w-full" />
          <div className="h-3.5 shimmer rounded w-5/6" />
          <div className="h-3.5 shimmer rounded w-4/6" />
        </div>
        <div className="pt-4 border-t border-ink-700 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 shimmer rounded-full" />
            <div className="h-3 w-12 shimmer rounded" />
          </div>
          <div className="h-3 w-20 shimmer rounded" />
        </div>
      </div>
    ))}
  </div>
);

export const SkeletonCard = () => (
  <div className="rounded-2xl border border-ink-700 bg-ink-800 p-6">
    <div className="h-5 shimmer rounded w-3/4 mb-3" />
    <div className="h-4 shimmer rounded w-full mb-2" />
    <div className="h-4 shimmer rounded w-4/5" />
  </div>
);
