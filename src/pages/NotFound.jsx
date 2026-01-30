import { Link } from 'react-router-dom';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-6xl font-bold text-primary-500 dark:text-primary-400">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">
        Page not found
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="mt-8 inline-block">
        <Button variant="primary" size="lg">
          Go home
        </Button>
      </Link>
    </div>
  );
}
