export default function Loader({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-2',
    lg: 'w-14 h-14 border-4',
  };
  return (
    <div
      className={`animate-spin rounded-full border-primary-200 border-t-primary-600 dark:border-primary-800 dark:border-t-primary-400 ${sizes[size]} ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
