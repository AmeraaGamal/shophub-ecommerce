export default function Skeleton({ className = '', ...props }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-gray-200 dark:bg-gray-700 ${className}`}
      {...props}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-card transition-all duration-300 hover:shadow-soft dark:border-gray-700 dark:bg-gray-800">
      <Skeleton className="aspect-square w-full rounded-xl mb-4" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2 mb-3" />
      <Skeleton className="h-6 w-20 mb-2" />
      <Skeleton className="h-10 w-full rounded-xl" />
    </div>
  );
}
