import React from "react";
import Sidebar from "../components/sidebar";
import { Plus, Calendar, LayoutGrid, FileText } from "lucide-react";

export default function MyTasks() {
  return (
    <div className="flex min-h-screen bg-[#E0E1DD] text-[#0D1B2A]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Section */}
      <main className="flex-1 flex flex-col">
        {/* Top Navigation Bar */}
        <header className="flex justify-between items-center px-8 py-4 bg-[#1B263B] text-[#E0E1DD] shadow-md">
          <h1 className="text-2xl font-semibold">My Tasks</h1>
          <div className="flex items-center gap-4">
            <button className="bg-[#415A77] hover:bg-[#778DA9] text-[#E0E1DD] px-4 py-2 rounded-lg flex items-center gap-2 transition">
              <Plus size={18} />
              Add Task
            </button>
            <div className="flex items-center gap-4">
              <Calendar className="cursor-pointer hover:text-[#778DA9]" />
              <LayoutGrid className="cursor-pointer hover:text-[#778DA9]" />
              <FileText className="cursor-pointer hover:text-[#778DA9]" />
            </div>
          </div>
        </header>

        {/* Task Table */}
        <section className="flex-1 p-8 bg-[#E0E1DD] overflow-auto">
          <div className="bg-white rounded-2xl shadow-md border border-[#778DA9]/30 overflow-hidden">
            <table className="min-w-full text-left border-collapse">
              <thead className="bg-[#415A77] text-[#E0E1DD]">
                <tr>
                  <th className="py-3 px-6 font-medium">Name</th>
                  <th className="py-3 px-6 font-medium">Due Date</th>
                  <th className="py-3 px-6 font-medium">Collaborators</th>
                  <th className="py-3 px-6 font-medium">Projects</th>
                  <th className="py-3 px-6 font-medium">Visibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E1DD]">
                {/* Recently Assigned */}
                <tr className="bg-[#E0E1DD]/40">
                  <td colSpan={5} className="py-2 px-6 font-semibold text-[#1B263B]">
                    Recently Assigned
                  </td>
                </tr>

                <tr className="hover:bg-[#E0E1DD]/60 transition">
                  <td className="py-3 px-6">Schedule kickoff meeting</td>
                  <td className="py-3 px-6">Oct 29, 2025</td>
                  <td className="py-3 px-6">You</td>
                  <td className="py-3 px-6">
                    <span className="bg-[#778DA9]/30 text-[#1B263B] px-2 py-1 rounded-md text-sm">
                      Cross-functional project
                    </span>
                  </td>
                  <td className="py-3 px-6">My Workspace</td>
                </tr>

                <tr className="hover:bg-[#E0E1DD]/60 transition">
                  <td className="py-3 px-6">Draft project brief</td>
                  <td className="py-3 px-6">Oct 30, 2025</td>
                  <td className="py-3 px-6">You</td>
                  <td className="py-3 px-6">
                    <span className="bg-[#778DA9]/30 text-[#1B263B] px-2 py-1 rounded-md text-sm">
                      Cross-functional project
                    </span>
                  </td>
                  <td className="py-3 px-6">My Workspace</td>
                </tr>

                {/* Future Tasks */}
                <tr className="bg-[#E0E1DD]/40">
                  <td colSpan={5} className="py-2 px-6 font-semibold text-[#1B263B]">
                    Upcoming
                  </td>
                </tr>
                <tr className="hover:bg-[#E0E1DD]/60 transition">
                  <td className="py-3 px-6 italic text-[#778DA9]">Add task...</td>
                  <td className="py-3 px-6"></td>
                  <td className="py-3 px-6"></td>
                  <td className="py-3 px-6"></td>
                  <td className="py-3 px-6"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
