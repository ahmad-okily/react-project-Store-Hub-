import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import useFetchProducts from "../hooks/useFetchProducts";

export default function Products() {
  const { products, loading } = useFetchProducts();
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState(["All"]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    setCategories([
      "All",
      ...Array.from(new Set(products.map((p) => p.category))),
    ]);
  }, [products]);

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading)
    return (
      <div className="flex justify-center items-center h-40">
        <span className="text-lg text-gray-500">Loading...</span>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-yellow-700 dark:to-yellow-500">
      {/* Amazon-like Top Bar */}
      <header className="bg-gradient-to-r from-yellow-400 to-yellow-200 dark:from-yellow-600 dark:to-yellow-400 py-4 shadow-md rounded-b-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-4 px-4">
          <h1 className="text-3xl font-extrabold text-yellow-700 dark:text-yellow-900 tracking-tight flex items-center gap-2">
            <span className="text-4xl">🛒</span> Products
          </h1>
          <form
            className="flex-1 flex justify-center"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full max-w-xl px-4 py-2 rounded-l-lg border-2 border-yellow-300 dark:border-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 bg-yellow-50 dark:bg-yellow-800"
            />
            <button className="px-6 py-2 bg-yellow-500 text-white font-bold rounded-r-lg hover:bg-yellow-600 transition shadow">
              Search
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 px-4 py-8">
        {/* Sidebar Categories */}
        <aside className="w-full md:w-60 mb-8 md:mb-0">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-4 sticky top-8 border border-yellow-200 dark:border-yellow-700">
            <h2 className="text-lg font-bold mb-4 text-yellow-700 dark:text-yellow-300">
              Categories
            </h2>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                      selectedCategory === cat
                        ? "bg-yellow-400 text-gray-900"
                        : "hover:bg-yellow-100 dark:hover:bg-yellow-700 text-gray-700 dark:text-yellow-200"
                    }`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-1">
          <h2 className="text-2xl font-bold mb-6 text-yellow-700 dark:text-yellow-300">
            {selectedCategory === "All" ? "All Products" : selectedCategory}
          </h2>
          {filteredProducts.length === 0 ? (
            <div className="flex justify-center items-center h-40">
              <span className="text-lg text-gray-500">No products found.</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
