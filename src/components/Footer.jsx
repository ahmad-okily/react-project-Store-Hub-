export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-0">
      <div className="w-full bg-gradient-to-r from-yellow-400 to-yellow-200 dark:from-yellow-600 dark:to-yellow-400 h-3" />

      <div className="bg-gray-800 py-4 flex justify-center">
        <button
          className="px-6 py-2 bg-yellow-500 text-white font-bold rounded hover:bg-yellow-600 transition shadow"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to Top
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8 py-10">
        <div>
          <h2 className="text-2xl font-extrabold text-yellow-500 mb-2">
            StoreHub
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            Your trusted destination for quality products, fast delivery, and
            great prices.
          </p>
          <span className="text-xs text-gray-500">Powered by Ahmad</span>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="text-lg font-bold text-yellow-400 mb-2">Shop</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/products" className="hover:text-yellow-400 transition">
                Products
              </a>
            </li>
            <li>
              <a href="/cart" className="hover:text-yellow-400 transition">
                Cart
              </a>
            </li>
            <li>
              <a href="/login" className="hover:text-yellow-400 transition">
                Login
              </a>
            </li>
            <li>
              <a href="/signup" className="hover:text-yellow-400 transition">
                Signup
              </a>
            </li>
          </ul>
        </div>

        {/* Info Links */}
        <div>
          <h3 className="text-lg font-bold text-yellow-400 mb-2">Info</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/about" className="hover:text-yellow-400 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-yellow-400 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-bold text-yellow-400 mb-2">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-yellow-400 text-2xl transition">
              🌐
            </a>
            <a href="#" className="hover:text-yellow-400 text-2xl transition">
              🐦
            </a>
            <a href="#" className="hover:text-yellow-400 text-2xl transition">
              📸
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-500 bg-gray-900">
        © {new Date().getFullYear()} StoreHub. All rights reserved.
      </div>
    </footer>
  );
}
