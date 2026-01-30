import { Link } from 'react-router-dom';
import Button from './Button';
import RatingStars from './RatingStars';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function ProductCard({ product, showAddToCart = true }) {
  const { addToCart } = useCart();
  const { id, image, title, price, rating = {} } = product;
  const rate = typeof rating === 'number' ? rating : (rating.rate ?? 0);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, image, title, price });
    toast.success('Added to cart');
  };

  return (
    <Link
      to={`/product/${id}`}
      className="group block rounded-2xl border border-gray-200 bg-white p-4 shadow-card transition-all duration-300 hover:shadow-soft hover:border-primary-200 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-primary-700"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-700 mb-4">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 mb-2 min-h-[2.5rem]">
        {title}
      </h3>
      <RatingStars rating={rate} className="mb-2" />
      <p className="text-lg font-bold text-primary-600 dark:text-primary-400 mb-3">
        ${price.toFixed(2)}
      </p>
      {showAddToCart && (
        <Button
          variant="primary"
          size="sm"
          className="w-full"
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      )}
    </Link>
  );
}
