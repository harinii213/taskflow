import React from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Header from "../components/Header";
import TaskList from "../components/TaskList";
import ProjectCard from "../components/ProjectCard";
import PeopleCard from "../components/PeopleCard";
import LearnTaskFlow from "../components/LearnTaskFlow";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-[#E0E1DD] text-[#0D1B2A] font-sans">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-8 overflow-y-auto">
        {/* Header */}
        <Header />

        {/* Dashboard Header Section */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8">
          <h2 className="text-2xl font-semibold text-[#1B263B] mb-4 sm:mb-0">
            Dashboard Overview
          </h2>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/mytasks")}
              className="bg-[#415A77] text-[#E0E1DD] px-5 py-2 rounded-xl shadow hover:bg-[#1B263B] transition"
            >
              View My Tasks →
            </button>

            <button
              onClick={() => navigate("/workspace")}
              className="bg-[#778DA9] text-[#0D1B2A] px-5 py-2 rounded-xl shadow hover:bg-[#415A77] hover:text-[#E0E1DD] transition"
            >
              Go to My Workspace →
            </button>
          </div>
        </div>

        {/* Task Section */}
        <section className="bg-[#FFFFFF] shadow-sm rounded-2xl p-6 mb-6 border border-[#778DA9]/30">
          <TaskList />
        </section>

        {/* Cards Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ProjectCard />
          <PeopleCard />
        </div>

        {/* Learn Section */}
        <div className="bg-[#1B263B] text-[#E0E1DD] rounded-2xl p-6 shadow-lg">
          <LearnTaskFlow />
        </div>
      </main>
    </div>
  );
}
