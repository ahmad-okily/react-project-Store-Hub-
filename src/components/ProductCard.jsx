import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="border border-yellow-200 dark:border-yellow-700 rounded-2xl p-4 shadow-md hover:shadow-2xl bg-white dark:bg-gray-900 flex flex-col transition-transform duration-200 hover:-translate-y-1 group">
      <div className="relative mb-3">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-44 object-cover rounded-xl group-hover:scale-105 transition"
        />
        {product.discountPercentage && (
          <span className="absolute top-2 left-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow">
            -{product.discountPercentage}%
          </span>
        )}
      </div>
      <h2 className="text-lg font-bold mb-1 text-yellow-700 dark:text-yellow-200 line-clamp-1">
        {product.title}
      </h2>
      <p className="text-gray-700 dark:text-yellow-200 line-clamp-2 text-sm mb-2">
        {product.description}
      </p>
      <div className="flex items-center gap-2 mb-2">
        <span className="font-bold text-yellow-700 dark:text-yellow-300 text-lg">
          ${product.price}
        </span>
        {product.discountPercentage && (
          <span className="text-xs line-through text-gray-400">
            $
            {(product.price / (1 - product.discountPercentage / 100)).toFixed(
              2
            )}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 px-2 py-0.5 rounded-full text-xs font-semibold">
          ⭐ {product.rating}
        </span>
        <span className="bg-yellow-200 text-yellow-900 dark:bg-yellow-700 dark:text-yellow-100 px-2 py-0.5 rounded-full text-xs font-semibold">
          {product.brand}
        </span>
      </div>
      <div className="mt-auto flex gap-2">
        <Link
          to={`/products/${product.id}`}
          className="flex-1 text-center bg-yellow-500 text-white px-3 py-2 rounded-lg hover:bg-yellow-600 transition font-semibold shadow"
        >
          View
        </Link>
        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-yellow-400 text-yellow-900 px-3 py-2 rounded-lg hover:bg-yellow-500 transition font-semibold shadow border border-yellow-600"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
