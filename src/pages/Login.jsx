import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../auth/firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      navigate("/dashboard"); // Redirect to dashboard after successful login
    } catch (err) {
      console.error("Firebase login error:", err);
      if (err.code === "auth/user-not-found") {
        setError("No account found with this email.");
      } else if (err.code === "auth/wrong-password") {
        setError("Incorrect password. Please try again.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#E0E1DD]">
      {/* Left Section */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-16 bg-[#E0E1DD] text-[#0D1B2A]">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-6">
          <img src="/logo.svg" alt="TaskFlow Logo" className="h-8" />
          <h1 className="text-2xl font-bold tracking-tight text-[#1B263B]">
            TaskFlow
          </h1>
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-semibold mb-2 text-[#1B263B]">
          Welcome Back!
        </h2>
        <p className="text-[#415A77] mb-8 text-center">
          Log in to continue to your workspace and manage your tasks.
        </p>

        {/* Login Form */}
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm space-y-5 bg-white p-8 rounded-2xl shadow-md border border-[#778DA9]/30"
        >
          <div>
            <label className="block text-sm font-medium text-[#1B263B] mb-1">
              Email address
            </label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-[#778DA9]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#415A77]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1B263B] mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border border-[#778DA9]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#415A77]"
            />
          </div>

          {/* Error message */}
          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <div className="flex justify-between items-center text-sm text-[#415A77]">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-[#415A77]" /> Remember me
            </label>
            <a href="#" className="text-[#415A77] hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading ? "bg-[#778DA9]" : "bg-[#415A77] hover:bg-[#1B263B]"
            } text-[#E0E1DD] py-3 rounded-lg font-semibold transition`}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>

          <p className="text-center text-sm text-[#415A77]">
            Don’t have an account?{" "}
            <a
              href="/createaccount"
              className="text-[#1B263B] font-medium hover:underline"
            >
              Sign up
            </a>
          </p>
        </form>
      </div>

      {/* Right Illustration Section */}
      <div className="hidden md:flex flex-1 bg-[#F7EAEA] items-center justify-center">
        <img
          src="/login-illustration.svg"
          alt="Illustration"
          className="max-w-md w-full p-8"
        />
      </div>
    </div>
  );
}
