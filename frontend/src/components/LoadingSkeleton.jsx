const LoadingSkeleton = ({ count = 6 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="bg-white dark:bg-gray-900 rounded-xl2 shadow-card overflow-hidden animate-pulse"
      >
        <div className="h-40 bg-gray-200 dark:bg-gray-800" />
        <div className="p-5 space-y-3">
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
          <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-1/2" />
          <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-full" />
          <div className="h-9 bg-gray-200 dark:bg-gray-800 rounded-xl w-full" />
        </div>
      </div>
    ))}
  </div>
);

export default LoadingSkeleton;
