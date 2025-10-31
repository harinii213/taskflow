import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import MyWorkspace from "./pages/MyWorkspace";

export default function App() {
  return (
    <Router>
      <div className="bg-[#E0E1DD] text-[#0D1B2A] min-h-screen font-sans">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/mytasks" element={<MyTasks />} />
          <Route path="/workspace" element={<MyWorkspace />} />
        </Routes>
      </div>
    </Router>
  );
}
