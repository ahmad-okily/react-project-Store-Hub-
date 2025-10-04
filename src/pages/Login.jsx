import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ حالة الأدمن
    if (username === "admin" && password === "admin") {
      const adminUser = { username: "admin", role: "admin" };
      login(adminUser);
      localStorage.setItem("user", JSON.stringify(adminUser));
      navigate("/dashboard");
      return;
    }

    // ✅ حالة المستخدم العادي
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = storedUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (foundUser) {
      login(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));
      navigate("/");
    } else {
      alert("❌ Username or password is incorrect");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-yellow-700 dark:to-yellow-500">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-900 shadow-2xl rounded-2xl p-8 w-full max-w-md border border-yellow-200 dark:border-yellow-700"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center text-yellow-700 dark:text-yellow-300 tracking-tight">
          Login
        </h2>

        <input
          type="text"
          placeholder="Username or Email"
          className="w-full border-2 border-yellow-300 dark:border-yellow-700 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border-2 border-yellow-300 dark:border-yellow-700 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition font-bold shadow"
        >
          Login
        </button>
      </form>
    </div>
  );
}
