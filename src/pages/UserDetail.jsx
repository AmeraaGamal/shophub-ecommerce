import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usersApi } from '../services/api';
import Button from '../components/Button';
import Skeleton from '../components/Skeleton';

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    usersApi
      .getById(id)
      .then((res) => setUser(res.data))
      .catch(() => setError('User not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800">
          <Skeleton className="h-16 w-16 rounded-full mb-6" />
          <Skeleton className="h-8 w-48 mb-4" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-3/4 mb-2" />
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-red-600 dark:text-red-400 mb-4">
          {error ?? 'User not found'}
        </p>
        <Link to="/users">
          <Button variant="primary">Back to Users</Button>
        </Link>
      </div>
    );
  }

  const address = user.address;
  const addrStr = address
    ? [address.street, address.city, address.zipcode].filter(Boolean).join(', ')
    : '';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/users"
        className="inline-block mb-6 text-primary-600 hover:text-primary-700 dark:text-primary-400"
      >
        ← Back to Users
      </Link>
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-card dark:border-gray-700 dark:bg-gray-800">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
            {user.name?.charAt(0) ?? '?'}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {user.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {user.email}
            </p>
            {user.phone && (
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                {user.phone}
              </p>
            )}
          </div>
        </div>
        {addrStr && (
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Address
            </h2>
            <p className="mt-1 text-gray-600 dark:text-gray-400">{addrStr}</p>
          </div>
        )}
      </div>
    </div>
  );
}
