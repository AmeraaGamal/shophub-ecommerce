import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsApi } from '../services/api';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import { ProductCardSkeleton } from '../components/Skeleton';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([productsApi.getAll(), productsApi.getCategories()])
      .then(([productsRes, categoriesRes]) => {
        setProducts(productsRes.data?.slice(0, 8) ?? []);
        setCategories(categoriesRes.data ?? []);
      })
      .catch(() => setError('Failed to load data'))
      .finally(() => setLoading(false));
  }, []);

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
    <div>
      <section className="relative overflow-hidden rounded-b-3xl bg-gradient-to-br from-primary-600 to-accent-600 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Welcome to ShopHub
          </h1>
          <p className="mt-4 text-lg text-primary-100">
            Discover quality products with fast delivery. Modern e-commerce made
            simple.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/shop">
              <Button
                variant="secondary"
                size="lg"
                className="!bg-white !text-primary-700 hover:!bg-primary-50"
              >
                Shop Now
              </Button>
            </Link>
            <Link to="/shop?sort=asc">
              <Button
                variant="outline"
                size="lg"
                className="!border-white !text-white hover:!bg-white/20"
              >
                Browse Deals
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Categories
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Explore by category
        </p>
        <div className="flex flex-wrap gap-3">
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-12 w-24 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse"
                />
              ))
            : categories.map((cat) => (
                <Link
                  key={cat}
                  to={`/shop?category=${encodeURIComponent(cat)}`}
                  className="rounded-2xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-card transition-all hover:border-primary-300 hover:shadow-soft dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-primary-600"
                >
                  {cat}
                </Link>
              ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Featured Products
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Hand-picked for you
            </p>
          </div>
          <Link to="/shop">
            <Button variant="outline" size="sm">
              View all
            </Button>
          </Link>
        </div>
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
