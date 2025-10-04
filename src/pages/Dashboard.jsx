import { useState } from "react";

export default function Dashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("auth") === "true"
  );
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    title: "",
    price: "",
    image: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "admin") {
      localStorage.setItem("auth", "true");
      setIsAuthenticated(true);
    } else {
      alert("Invalid username or password");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.price || !form.image) {
      alert("Please fill all fields");
      return;
    }
    const newProduct = { id: Date.now(), ...form };
    setProducts([...products, newProduct]);
    alert("✅ Product added successfully!");
    setForm({ title: "", price: "", image: "" });
  };

  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-yellow-700 dark:to-yellow-500">
        <form
          onSubmit={handleLogin}
          className="bg-white dark:bg-gray-900 shadow-2xl rounded-2xl p-8 w-full max-w-md border border-yellow-200 dark:border-yellow-700"
        >
          <h1 className="text-3xl font-extrabold mb-6 text-center text-yellow-700 dark:text-yellow-300 tracking-tight">
            Dashboard Login
          </h1>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mb-3 px-4 py-2 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-6 px-4 py-2 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
          />
          <button className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition font-bold shadow">
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-yellow-700 dark:to-yellow-500 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-6 text-yellow-700 dark:text-yellow-300 tracking-tight text-center">
          Admin Dashboard
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 mb-8 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-2xl border border-yellow-200 dark:border-yellow-700"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Product name"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="flex-1 px-4 py-2 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
            />
            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-32 px-4 py-2 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
            />
            <input
              type="text"
              placeholder="Image URL"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="flex-1 px-4 py-2 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
            />
          </div>
          <button className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition font-bold shadow">
            Add Product
          </button>
        </form>

        {products.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white dark:bg-gray-900 border border-yellow-200 dark:border-yellow-700 rounded-2xl shadow-lg p-4 flex flex-col items-center"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-32 object-cover rounded-xl mb-2 border border-yellow-100 dark:border-yellow-800"
                />
                <h2 className="font-semibold mt-2 text-yellow-700 dark:text-yellow-300 text-lg text-center">
                  {p.title}
                </h2>
                <p className="text-gray-700 dark:text-yellow-200 font-bold text-base">
                  ${p.price}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
