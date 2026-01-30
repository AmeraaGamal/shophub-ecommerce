export default function RatingStars({ rating = 0, max = 5, size = 'sm' }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = max - full - half;
  const sizeClass = size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Rating: ${rating} out of ${max}`}
    >
      {Array.from({ length: full }, (_, i) => (
        <span
          key={`full-${i}`}
          className={`${sizeClass} text-amber-400`}
          aria-hidden
        >
          ★
        </span>
      ))}
      {half ? (
        <span className={`${sizeClass} text-amber-400 opacity-80`} aria-hidden>
          ★
        </span>
      ) : null}
      {Array.from({ length: empty }, (_, i) => (
        <span
          key={`empty-${i}`}
          className={`${sizeClass} text-gray-300 dark:text-gray-600`}
          aria-hidden
        >
          ★
        </span>
      ))}
      <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}
