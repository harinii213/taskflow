import React, { useState } from "react";
import { motion } from "framer-motion";
import { auth, db } from "../auth/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function UserProfileSetup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    rollNumber: "",
    skills: "",
    projectCount: "",
    githubLink: "",
    bio: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = auth.currentUser;

    if (!user) {
      alert("User not logged in!");
      return;
    }

    try {
      const ref = doc(db, "users", user.uid);

      await setDoc(
        ref,
        {
          ...formData,
          email: user.email,
          uid: user.uid,
          role: "user",
        },
        { merge: true }
      );

      alert("Profile saved successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Error saving user data", err);
      alert("Error saving profile ❌");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-[#E0E1DD] px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-xl border border-[#778DA9]/30"
      >
        <h2 className="text-3xl font-bold text-[#1B263B] mb-4 text-center">
          Complete Your Profile
        </h2>

        <p className="text-center text-[#415A77] mb-6">
          Help your admin understand your expertise 👇
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="rollNumber"
            placeholder="Roll Number"
            value={formData.rollNumber}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="skills"
            placeholder="Your Technical Skills (React, Python...)"
            value={formData.skills}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="number"
            name="projectCount"
            placeholder="Number of Completed Projects"
            value={formData.projectCount}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="githubLink"
            placeholder="GitHub Repository Link"
            value={formData.githubLink}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <textarea
            name="bio"
            placeholder="Short Bio (optional)"
            value={formData.bio}
            onChange={handleChange}
            rows="3"
            className="w-full border p-3 rounded-lg"
          ></textarea>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-[#415A77] text-white py-3 rounded-lg font-semibold hover:bg-[#1B263B] transition"
          >
            Save Profile
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
