import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, ListCheck, Mail, FolderKanban, Users } from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  // Highlight active route
  const linkStyle = (path) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
      location.pathname === path
        ? "bg-[#415A77] text-[#E0E1DD]"
        : "text-[#E0E1DD] hover:bg-[#415A77]/60 hover:text-[#E0E1DD]"
    }`;

  return (
    <aside className="w-64 bg-[#0D1B2A] text-[#E0E1DD] flex flex-col justify-between p-6 min-h-screen">
      {/* Top Section */}
      <div>
        {/* Logo */}
        <h1 className="text-2xl font-bold mb-10 text-[#E0E1DD] tracking-wide">
          TaskFlow
        </h1>

        {/* Navigation Links */}
        <nav className="space-y-2">
          <Link to="/" className={linkStyle("/")}>
            <Home size={18} /> Dashboard
          </Link>

          <Link to="/mytasks" className={linkStyle("/mytasks")}>
            <ListCheck size={18} /> My Tasks
          </Link>

          <Link to="/workspace" className={linkStyle("/workspace")}>
            <Users size={18} /> My Workspace
          </Link>

          <Link to="/inbox" className={linkStyle("/inbox")}>
            <Mail size={18} /> Inbox
          </Link>

          <Link to="/projects" className={linkStyle("/projects")}>
            <FolderKanban size={18} /> Projects
          </Link>
        </nav>
      </div>

      {/* Footer Section */}
      <footer className="text-sm text-[#778DA9] mt-8 border-t border-[#415A77]/30 pt-4">
        <p>© 2025 TaskFlow</p>
      </footer>
    </aside>
  );
}
