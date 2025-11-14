import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

// Pages
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import MyWorkspace from "./pages/MyWorkspace";
import CreateAccount from "./pages/CreateAccount";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import UserLogin from "./pages/UserLogin";
import AdminDashboard from "./pages/AdminDashboard";
import UserProfileSetup from "./pages/UserProfileSetup";   // ✅ IMPORTANT

// Firebase Auth
import { auth } from "./auth/firebase";
import { onAuthStateChanged } from "firebase/auth";

// -----------------------------------------------------
// 🔐 Protected Route Component
// -----------------------------------------------------
function ProtectedRoute({ children }) {
  const [user, setUser] = useState(undefined); // undefined = checking auth

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (user === undefined) {
    return (
      <div className="flex items-center justify-center h-screen text-lg font-medium text-[#1B263B]">
        Loading...
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}

// -----------------------------------------------------
// 🏠 Landing Page — Choose Login Type
// -----------------------------------------------------
function ChooseLogin() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#0D1B2A] via-[#1B263B] to-[#415A77] text-[#E0E1DD] p-6">
      <h1 className="text-4xl font-bold mb-8 text-center tracking-wide">
        Welcome to <span className="text-[#778DA9]">TaskFlow</span>
      </h1>

      <p className="text-lg text-center max-w-xl mb-10 opacity-90">
        Streamline your workflow and collaborate efficiently.
        Choose your login type below to get started!
      </p>

      <div className="flex flex-col sm:flex-row gap-6">
        <button
          onClick={() => navigate("/admin-login")}
          className="bg-[#778DA9] hover:bg-[#415A77] text-[#E0E1DD] px-8 py-3 rounded-xl shadow-lg text-lg font-semibold transition-all duration-200 hover:scale-105"
        >
          👑 Admin Login
        </button>
        <button
          onClick={() => navigate("/user-login")}
          className="bg-[#E0E1DD] hover:bg-[#A9BFD8] text-[#1B263B] px-8 py-3 rounded-xl shadow-lg text-lg font-semibold transition-all duration-200 hover:scale-105"
        >
          👥 User Login
        </button>
      </div>

      <p className="mt-10 text-sm opacity-70">
        Don’t have an account?{" "}
        <a
          href="/create-account"
          className="underline hover:text-[#A9BFD8] transition-colors"
        >
          Create one here
        </a>
      </p>
    </div>
  );
}

// -----------------------------------------------------
// 🌐 Main App Component
// -----------------------------------------------------
export default function App() {
  return (
    <Router>
      <div className="bg-[#E0E1DD] text-[#0D1B2A] min-h-screen font-sans">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<ChooseLogin />} />
          <Route path="/login" element={<Login />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/user-login" element={<UserLogin />} />

          {/* 🔐 Protected User Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mytasks"
            element={
              <ProtectedRoute>
                <MyTasks />
              </ProtectedRoute>
            }
          />

          <Route
            path="/workspace"
            element={
              <ProtectedRoute>
                <MyWorkspace />
              </ProtectedRoute>
            }
          />

          {/* Admin Route */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* 📌 User Profile Setup (no protection, happens after login) */}
          <Route path="/setup-profile" element={<UserProfileSetup />} />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
