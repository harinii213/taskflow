import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../auth/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Email and password cannot be empty!");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Firebase authentication
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Step 2: Fetch user details from Firestore
      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);

      if (!snap.exists()) {
        alert("User record not found in Firestore ❌");
        setLoading(false);
        return;
      }

      const data = snap.data();
      console.log("User Data:", data);

      // Step 3: Check admin role
      if (data.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        alert("❌ Access denied — You are not an admin!");
      }
    } catch (err) {
      console.error("Login Error:", err.message);
      alert("Invalid credentials ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#0D1B2A] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-[#1B263B] p-10 rounded-3xl shadow-2xl w-[400px] border border-[#415A77]/30"
      >
        <h2 className="text-3xl font-bold text-[#E0E1DD] mb-2 text-center">
          Admin Login
        </h2>
        <p className="text-[#778DA9] text-center mb-6">
          Welcome back, TaskFlow Admin 👑
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Admin Email"
            className="bg-[#E0E1DD]/10 text-[#E0E1DD] p-3 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-[#778DA9] placeholder-[#778DA9]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="bg-[#E0E1DD]/10 text-[#E0E1DD] p-3 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-[#778DA9] placeholder-[#778DA9]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <motion.button
            whileHover={!loading ? { scale: 1.05 } : {}}
            whileTap={!loading ? { scale: 0.97 } : {}}
            type="submit"
            disabled={loading}
            className={`${
              loading
                ? "bg-[#778DA9]/60 cursor-not-allowed"
                : "bg-[#415A77] hover:bg-[#778DA9]"
            } text-[#E0E1DD] py-3 rounded-lg mt-3 font-semibold transition-all`}
          >
            {loading ? "Logging in..." : "Log In"}
          </motion.button>
        </form>

        <p className="text-sm text-center text-[#778DA9] mt-5">
          Not an admin?{" "}
          <a href="/user-login" className="text-[#E0E1DD] hover:underline">
            Switch to User Login →
          </a>
        </p>
      </motion.div>
    </div>
  );
}
