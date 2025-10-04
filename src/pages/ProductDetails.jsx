import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-8">Loading...</p>;
  if (!product) return <p className="p-8">Product not found</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-12 grid md:grid-cols-2 gap-10 bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-yellow-700 dark:to-yellow-500 rounded-2xl shadow-2xl mt-8 border border-yellow-200 dark:border-yellow-700">
      {/* Product Image */}
      <div className="flex flex-col items-center justify-center">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full max-w-md h-[340px] object-cover rounded-2xl shadow-lg border-4 border-yellow-200 dark:border-yellow-700 mb-4"
        />
        <div className="flex flex-wrap gap-2 justify-center">
          {product.images?.slice(0, 4).map((img, i) => (
            <img
              key={i}
              src={img}
              alt={product.title + " " + i}
              className="w-16 h-16 object-cover rounded-lg border border-yellow-200 dark:border-yellow-700 hover:scale-105 transition"
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <span className="inline-block px-3 py-1 bg-yellow-400 text-yellow-900 dark:bg-yellow-700 dark:text-yellow-100 rounded-full text-xs font-semibold uppercase tracking-wide">
            {product.category}
          </span>
          <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 rounded-full text-xs font-semibold">
            ⭐ {product.rating}
          </span>
          {product.stock < 10 && (
            <span className="inline-block px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 rounded-full text-xs font-semibold">
              Only {product.stock} left!
            </span>
          )}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-3 text-yellow-700 dark:text-yellow-100">
          {product.title}
        </h1>
        <p className="text-gray-800 dark:text-yellow-200 mb-4 text-lg">
          {product.description}
        </p>
        <div className="flex items-center gap-4 mb-6">
          <span className="text-2xl font-bold text-yellow-700 dark:text-yellow-200">
            ${product.price}
          </span>
          {product.discountPercentage && (
            <span className="text-sm line-through text-gray-400">
              $
              {(product.price / (1 - product.discountPercentage / 100)).toFixed(
                2
              )}
            </span>
          )}
          {product.discountPercentage && (
            <span className="ml-2 px-2 py-1 bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300 rounded-full text-xs font-semibold">
              -{product.discountPercentage}%
            </span>
          )}
        </div>

        <div className="flex gap-4 mb-4">
          <button
            onClick={() => addToCart(product)}
            className="px-8 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition font-semibold shadow"
          >
            Add to Cart
          </button>
          <button className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition font-semibold shadow">
            Buy Now
          </button>
        </div>
        <div className="text-sm text-yellow-700 dark:text-yellow-200">
          <span className="font-semibold">Brand:</span> {product.brand}
        </div>
      </div>
    </div>
  );
}
