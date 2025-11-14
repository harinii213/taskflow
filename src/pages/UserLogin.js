import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../auth/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export default function UserLogin() {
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
      // Step 1: Firebase login
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Step 2: Fetch Firestore data
      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);

      if (!snap.exists()) {
        alert("User record not found in Firestore ❌");
        setLoading(false);
        return;
      }

      const data = snap.data();
      console.log("User Data:", data);

      // Step 3: Role check
      if (data.role !== "user") {
        alert("❌ Access denied — This is NOT a user account!");
        return;
      }

      // Step 4: Redirect based on profile completion
      if (data.profileCompleted === true) {
        navigate("/dashboard"); // Already completed profile
      } else {
        navigate("/setup-profile"); // First time login
      }

    } catch (err) {
      console.error("Login Error:", err.message);
      alert("Invalid credentials ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#E0E1DD] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-[#FFFFFF] p-10 rounded-3xl shadow-2xl w-[400px] border border-[#778DA9]/30"
      >
        <h2 className="text-3xl font-bold text-[#1B263B] mb-2 text-center">
          User Login
        </h2>
        <p className="text-[#415A77] text-center mb-6">
          Welcome to TaskFlow Team 👩‍💻
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            className="border border-[#778DA9]/40 text-[#1B263B] p-3 rounded-lg 
            focus:outline-none focus:ring-2 focus:ring-[#415A77] placeholder-[#778DA9]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="border border-[#778DA9]/40 text-[#1B263B] p-3 rounded-lg 
            focus:outline-none focus:ring-2 focus:ring-[#415A77] placeholder-[#778DA9]"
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
                ? "bg-[#415A77]/60 cursor-not-allowed" 
                : "bg-[#415A77] hover:bg-[#1B263B]"
            } text-[#E0E1DD] py-3 rounded-lg mt-3 font-semibold transition`}
          >
            {loading ? "Logging in..." : "Log In"}
          </motion.button>
        </form>

        <p className="text-sm text-center text-[#415A77] mt-5">
          Are you an admin?{" "}
          <a href="/admin-login" className="text-[#1B263B] hover:underline">
            Go to Admin Login →
          </a>
        </p>
      </motion.div>
    </div>
  );
}
