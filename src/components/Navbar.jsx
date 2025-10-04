import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-yellow-400 to-yellow-200 dark:from-yellow-600 dark:to-yellow-400 shadow-md border-b border-yellow-300 dark:border-yellow-700 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-extrabold text-yellow-700 group-hover:text-yellow-800 transition">
            🛍️
          </span>
          <span className="text-xl font-bold text-gray-900 dark:text-gray-900 tracking-tight group-hover:text-yellow-700 transition">
            StoreHub
          </span>
        </Link>
        <div className="hidden md:flex gap-6 font-semibold text-base">
          <Link
            to="/"
            className={`transition px-2 py-1 rounded ${
              isActive("/")
                ? "bg-yellow-500 text-white"
                : "hover:text-yellow-700 hover:bg-yellow-100 dark:hover:bg-yellow-700 text-gray-900 dark:text-gray-900"
            }`}
          >
            Home
          </Link>
          <Link
            to="/products"
            className={`transition px-2 py-1 rounded ${
              isActive("/products")
                ? "bg-yellow-500 text-white"
                : "hover:text-yellow-700 hover:bg-yellow-100 dark:hover:bg-yellow-700 text-gray-900 dark:text-gray-900"
            }`}
          >
            Products
          </Link>
          {user?.role === "admin" && (
            <Link
              to="/dashboard"
              className={`transition px-2 py-1 rounded ${
                isActive("/dashboard")
                  ? "bg-yellow-500 text-white"
                  : "hover:text-yellow-700 hover:bg-yellow-100 dark:hover:bg-yellow-700 text-gray-900 dark:text-gray-900"
              }`}
            >
              Dashboard
            </Link>
          )}
        </div>
      </div>

      {/* Right Side */}
      <div className="flex gap-4 items-center">
        <Link to="/cart" className="relative group">
          <span className="text-2xl">🛒</span>
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow-md animate-bounce">
              {cart.length}
            </span>
          )}
        </Link>

        {user ? (
          <>
            <span className="text-sm text-gray-900 dark:text-gray-900">
              Hello, <span className="font-bold">{user.username}</span>
            </span>
            <button
              onClick={logout}
              className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm font-semibold text-white shadow"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="px-4 py-2 bg-yellow-500 rounded-lg hover:bg-yellow-600 transition text-sm font-semibold text-white shadow"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition text-sm font-semibold text-white shadow"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
