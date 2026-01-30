import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsApi } from '../services/api';
import Button from '../components/Button';
import RatingStars from '../components/RatingStars';
import Skeleton from '../components/Skeleton';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    productsApi
      .getById(id)
      .then((res) => setProduct(res.data))
      .catch(() => setError('Product not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      id: product.id,
      image: product.image,
      title: product.title,
      price: product.price,
    });
    toast.success('Added to cart');
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-square w-full rounded-2xl" />
          <div>
            <Skeleton className="h-8 w-3/4 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-6 w-24 mb-6" />
            <Skeleton className="h-12 w-32" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-red-600 dark:text-red-400 mb-4">
          {error ?? 'Product not found'}
        </p>
        <Link to="/shop">
          <Button variant="primary">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  const rating =
    typeof product.rating === 'number'
      ? product.rating
      : (product.rating?.rate ?? 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
          <img
            src={product.image}
            alt={product.title}
            className="aspect-square w-full object-contain p-8"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wide">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
            {product.title}
          </h1>
          <RatingStars rating={rating} size="lg" className="mt-3" />
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {product.description}
          </p>
          <p className="mt-6 text-3xl font-bold text-primary-600 dark:text-primary-400">
            ${product.price?.toFixed(2)}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="primary" size="lg" onClick={handleAddToCart}>
              Add to Cart
            </Button>
            <Link to="/shop">
              <Button variant="outline" size="lg">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
