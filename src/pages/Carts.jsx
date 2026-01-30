import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { cartsApi } from '../services/api';
import Button from '../components/Button';
import Skeleton from '../components/Skeleton';

export default function Carts() {
  const [searchParams] = useSearchParams();
  const cartId = searchParams.get('id');
  const userId = searchParams.get('userId');

  const [carts, setCarts] = useState([]);
  const [selectedCart, setSelectedCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    let promise;
    if (cartId) {
      promise = cartsApi.getById(cartId).then((res) => {
        setCarts(res.data ? [res.data] : []);
        setSelectedCart(res.data ?? null);
      });
    } else if (userId) {
      promise = cartsApi.getByUser(userId).then((res) => {
        setCarts(res.data ?? []);
        setSelectedCart(null);
      });
    } else {
      promise = cartsApi.getAll().then((res) => {
        setCarts(res.data ?? []);
        setSelectedCart(null);
      });
    }
    promise
      .catch(() => setError('Failed to load carts'))
      .finally(() => setLoading(false));
  }, [cartId, userId]);

  const loadCartDetail = (id) => {
    setDetailLoading(true);
    cartsApi
      .getById(id)
      .then((res) => setSelectedCart(res.data))
      .catch(() => setSelectedCart(null))
      .finally(() => setDetailLoading(false));
  };

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
        <Button variant="primary" onClick={() => window.location.reload()}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Carts (Demo)
      </h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Carts list
          </h2>
          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full rounded-xl" />
              ))}
            </div>
          ) : carts.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">No carts found.</p>
          ) : (
            <div className="space-y-2">
              {carts.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => loadCartDetail(c.id)}
                  className={`w-full rounded-xl border p-4 text-left transition-all ${
                    selectedCart?.id === c.id
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 dark:border-primary-600'
                      : 'border-gray-200 bg-white hover:border-primary-200 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-primary-700'
                  }`}
                >
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    Cart #{c.id}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    User ID: {c.userId}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Cart details
          </h2>
          {detailLoading ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <Skeleton className="h-6 w-32 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
            </div>
          ) : selectedCart ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-gray-700 dark:bg-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Cart ID: {selectedCart.id}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                User ID: {selectedCart.userId}
              </p>
              <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                Products:
              </p>
              <ul className="space-y-2">
                {(selectedCart.products ?? []).map((p, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span>Product ID: {p.productId}</span>
                    <span>Qty: {p.quantity ?? 1}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center dark:border-gray-700 dark:bg-gray-800">
              <p className="text-gray-500 dark:text-gray-400">
                Click a cart to view details.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
