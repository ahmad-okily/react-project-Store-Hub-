import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSignup = (e) => {
    e.preventDefault();

    if (username.length < 3)
      return setError("Username must be at least 3 characters");
    if (!email.includes("@")) return setError("Invalid email");
    if (password.length < 6)
      return setError("Password must be at least 6 characters");

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.find((u) => u.email === email)) {
      return setError("Email already registered");
    }

    const newUser = { username, email, password, role: "user" };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    login(newUser);
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-yellow-700 dark:to-yellow-500">
      <form
        onSubmit={handleSignup}
        className="bg-white dark:bg-gray-900 shadow-2xl rounded-2xl p-8 w-full max-w-md border border-yellow-200 dark:border-yellow-700"
      >
        <h1 className="text-3xl font-extrabold mb-6 text-center text-yellow-700 dark:text-yellow-300 tracking-tight">
          Sign Up
        </h1>
        {error && <p className="text-red-500 mb-3">{error}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-3 px-4 py-2 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 px-4 py-2 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-4 py-2 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 dark:text-gray-100 bg-yellow-50 dark:bg-yellow-800"
        />

        <button
          type="submit"
          className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition font-bold shadow"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
