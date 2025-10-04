import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  if (cart.length === 0)
    return (
      <div className="min-h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-yellow-700 dark:to-yellow-500 p-8 rounded-2xl mt-8 mx-4">
        <span className="text-2xl text-yellow-700 dark:text-yellow-200 font-bold mb-2">
          🛒
        </span>
        <p className="text-lg text-yellow-700 dark:text-yellow-200 font-semibold">
          Your cart is empty.
        </p>
      </div>
    );

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-yellow-700 dark:to-yellow-500 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-8 text-yellow-700 dark:text-yellow-300 tracking-tight text-center">
          Your Cart
        </h1>
        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white dark:bg-gray-900 border border-yellow-200 dark:border-yellow-700 rounded-2xl shadow p-4 gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-xl border border-yellow-100 dark:border-yellow-800"
                />
                <div>
                  <h2 className="text-lg font-bold text-yellow-700 dark:text-yellow-200 mb-1 line-clamp-1">
                    {item.title}
                  </h2>
                  <p className="text-gray-700 dark:text-yellow-200 text-sm line-clamp-2 mb-1">
                    {item.description}
                  </p>
                  <span className="font-bold text-yellow-700 dark:text-yellow-300 text-base">
                    ${item.price}
                  </span>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition font-semibold shadow"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center bg-yellow-200 dark:bg-yellow-700 rounded-xl p-4 shadow font-bold text-lg text-yellow-900 dark:text-yellow-100">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
