import React from "react";
import { Home, Inbox, FolderKanban, Users, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r flex flex-col justify-between">
      <div>
        <div className="p-4 font-extrabold text-2xl text-indigo-600 tracking-tight">
          TaskFlow
        </div>

        <nav className="space-y-2 mt-4">
          <NavItem icon={<Home size={18} />} label="Home" />
          <NavItem icon={<Inbox size={18} />} label="Inbox" />
          <NavItem icon={<FolderKanban size={18} />} label="Projects" />
          <NavItem icon={<Users size={18} />} label="Team" />
        </nav>
      </div>

      <div className="p-4 border-t">
        <NavItem icon={<Settings size={18} />} label="Settings" />
      </div>
    </aside>
  );
}

const NavItem = ({ icon, label }) => (
  <div className="flex items-center px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer text-gray-700">
    <span className="mr-3">{icon}</span>
    {label}
  </div>
);
