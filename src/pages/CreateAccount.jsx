import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../auth/firebase";

export default function CreateAccount() {
  const navigate = useNavigate(); // ✅ Correctly initialized navigate

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    password: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();

    if (!formData.agree) {
      alert("Please agree to the terms before continuing.");
      return;
    }

    try {
      // ✅ Create user in Firebase Authentication
      await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      alert("Account created successfully! Please log in now.");
      navigate("/login"); // ✅ Navigate to login page
    } catch (error) {
      console.error("Error creating account:", error.message);
      alert("Account creation failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0D1B2A]">
      <div className="bg-white rounded-2xl shadow-lg w-[90%] md:w-[60%] lg:w-[45%] xl:w-[40%] p-8 md:p-10 text-[#1B263B]">
        {/* Logo + Header */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
          <img src="/logo.svg" alt="TaskFlow Logo" className="h-6 md:h-8" />
          <h1 className="text-2xl font-semibold text-[#0D1B2A] text-center md:text-left">
            Create your account
          </h1>
        </div>

        {/* Trusted by Logos */}
        <div className="flex flex-wrap justify-center gap-6 mb-8 opacity-80">
          {["walmart.png", "schneider.png", "lyft.png", "ogilvy.png", "aveva.png"].map(
            (logo, i) => (
              <img
                key={i}
                src={`/${logo}`}
                alt="brand"
                className="h-5 md:h-6 object-contain"
              />
            )
          )}
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleCreateAccount}>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-[#778DA9]/40 rounded-lg p-3 focus:outline-none focus:border-[#415A77] transition"
          />

          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-[#778DA9]/40 rounded-lg p-3 focus:outline-none focus:border-[#415A77] transition"
          />

          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full border border-[#778DA9]/40 rounded-lg p-3 focus:outline-none focus:border-[#415A77] transition"
          />

          <input
            type="text"
            name="company"
            placeholder="Your company name"
            value={formData.company}
            onChange={handleChange}
            className="w-full border border-[#778DA9]/40 rounded-lg p-3 focus:outline-none focus:border-[#415A77] transition"
          />

          <div className="flex items-center gap-2 mt-4">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="h-4 w-4 accent-[#415A77]"
            />
            <p className="text-sm text-[#1B263B]">
              I agree to the{" "}
              <a href="#" className="text-[#415A77] underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-[#415A77] underline">
                Privacy Policy
              </a>
              .
            </p>
          </div>

          {/* Create Account Button */}
          <button
            type="submit"
            className="mt-6 w-full bg-[#415A77] text-[#E0E1DD] font-medium py-3 rounded-lg hover:bg-[#1B263B] transition"
          >
            Create Account
          </button>
        </form>

        {/* Login Section */}
        <div className="mt-6 text-center text-sm text-[#1B263B]">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-[#415A77] font-medium hover:underline"
          >
            Login
          </button>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === 0 ? "bg-[#415A77]" : "bg-[#778DA9]/30"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
