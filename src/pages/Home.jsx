// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const navigate = useNavigate();

  // Fetch reviews from API
  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/comments?_limit=5"
        );
        const data = await res.json();
        setReviews(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    }
    fetchReviews();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-yellow-700 dark:to-yellow-500 py-10 px-4 space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-yellow-400 to-yellow-200 dark:from-yellow-600 dark:to-yellow-400 text-yellow-900 dark:text-yellow-100 rounded-2xl shadow-2xl mb-8">
        <h1 className="text-5xl font-extrabold mb-4 tracking-tight">
          Welcome to StoreHub
        </h1>
        <p className="text-lg mb-6 font-medium">
          Your best shopping place for quality and value
        </p>
        <button
          className="px-8 py-3 bg-yellow-500 text-white font-bold rounded-xl shadow hover:bg-yellow-600 transition text-lg"
          onClick={() => navigate("/products")}
        >
          Start Shopping
        </button>
      </section>

      {/* About Section */}
      <section className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-extrabold mb-4 text-yellow-700 dark:text-yellow-200">
          About Us
        </h2>
        <p className="text-yellow-900 dark:text-yellow-100 mb-6 text-lg">
          StoreHub was created by{" "}
          <span className="font-semibold">Admin Ahmad</span> to make shopping
          easier, faster, and more enjoyable. Our shop provides top-quality
          products at affordable prices, and we always put the customer first.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 border border-yellow-200 dark:border-yellow-700 rounded-2xl shadow-xl bg-white dark:bg-gray-900">
            <h3 className="font-bold text-xl mb-2 text-yellow-700 dark:text-yellow-200">
              👨‍💻 The Admin
            </h3>
            <p className="text-yellow-900 dark:text-yellow-100">
              Ahmad, with years of experience in e-commerce, ensures smooth
              operations and excellent customer service.
            </p>
          </div>
          <div className="p-6 border border-yellow-200 dark:border-yellow-700 rounded-2xl shadow-xl bg-white dark:bg-gray-900">
            <h3 className="font-bold text-xl mb-2 text-yellow-700 dark:text-yellow-200">
              🏬 The Shop
            </h3>
            <p className="text-yellow-900 dark:text-yellow-100">
              A wide variety of products ranging from electronics to fashion,
              all available with fast delivery and secure payments.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-extrabold text-center mb-8 text-yellow-700 dark:text-yellow-200">
          Customer Reviews
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div
                key={review.id}
                className="p-4 border border-yellow-200 dark:border-yellow-700 rounded-2xl shadow hover:shadow-xl transition bg-white dark:bg-gray-900"
              >
                <h3 className="font-semibold text-lg text-yellow-700 dark:text-yellow-200">
                  {review.name}
                </h3>
                <p className="text-sm text-yellow-600 dark:text-yellow-300 mb-2">
                  {review.email}
                </p>
                <p className="text-yellow-900 dark:text-yellow-100">
                  {review.body}
                </p>
              </div>
            ))
          ) : (
            <p className="text-center text-yellow-700 dark:text-yellow-200">
              Loading reviews...
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
