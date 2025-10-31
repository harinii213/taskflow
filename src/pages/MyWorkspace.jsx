import React from "react";
import Sidebar from "../components/sidebar";
import { User, PlusCircle, FileText, Users, Target } from "lucide-react";

export default function MyWorkspace() {
  return (
    <div className="flex min-h-screen bg-[#E0E1DD] text-[#0D1B2A]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="border-b border-[#778DA9]/30 pb-4 mb-6">
          <h1 className="text-2xl font-semibold text-[#1B263B] mb-2">
            My Workspace
          </h1>

          {/* Tabs */}
          <div className="flex gap-6 text-sm text-[#415A77] font-medium">
            <button className="border-b-2 border-[#415A77] pb-2">
              Overview
            </button>
            <button className="hover:text-[#1B263B]">Members</button>
            <button className="hover:text-[#1B263B]">All Work</button>
            <button className="hover:text-[#1B263B]">Messages</button>
            <button className="hover:text-[#1B263B]">Calendar</button>
            <button className="hover:text-[#1B263B]">Knowledge</button>
            <button className="hover:text-[#1B263B]">+</button>
          </div>
        </div>

        {/* Workspace Intro */}
        <section className="bg-white rounded-2xl shadow p-6 border border-[#778DA9]/20 mb-8">
          <div className="flex flex-col items-center text-center">
            <div className="bg-[#778DA9]/30 text-[#1B263B] rounded-full w-20 h-20 flex items-center justify-center text-3xl font-semibold mb-3">
              M
            </div>
            <h2 className="text-xl font-semibold mb-2">My Workspace</h2>
            <p className="text-[#415A77] text-sm mb-6">
              Click to add team description…
            </p>

            <div className="grid md:grid-cols-3 gap-4 w-full max-w-3xl">
              <div className="border border-[#778DA9]/30 rounded-xl p-4 hover:shadow-md transition">
                <h3 className="font-semibold text-[#1B263B] mb-2">
                  Add team description
                </h3>
                <p className="text-sm text-[#415A77]">
                  Describe your team’s purpose and responsibilities
                </p>
              </div>

              <div className="border border-[#778DA9]/30 rounded-xl p-4 hover:shadow-md transition">
                <h3 className="font-semibold text-[#1B263B] mb-2">Add work</h3>
                <p className="text-sm text-[#415A77]">
                  Link projects, portfolios, or templates helpful for your team
                </p>
              </div>

              <div className="border border-[#778DA9]/30 rounded-xl p-4 hover:shadow-md transition">
                <h3 className="font-semibold text-[#1B263B] mb-2">
                  Add teammates
                </h3>
                <p className="text-sm text-[#415A77]">
                  Start collaborating by inviting teammates
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Section */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Curated Work */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6 border border-[#778DA9]/20">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-[#1B263B]">
                Curated Work
              </h3>
              <button className="text-sm text-[#415A77] hover:text-[#1B263B]">
                View all work
              </button>
            </div>

            <div className="space-y-4 text-sm text-[#415A77]">
              <div className="flex items-center gap-3 p-3 rounded-lg border border-[#778DA9]/20 hover:bg-[#E0E1DD]/40">
                <FileText size={16} /> Portfolio link or template
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-[#778DA9]/20 hover:bg-[#E0E1DD]/40">
                <FileText size={16} /> Project overview
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-[#778DA9]/20 hover:bg-[#E0E1DD]/40">
                <FileText size={16} /> Team resources
              </div>
            </div>

            <div className="text-center mt-6">
              <button className="bg-[#415A77] text-[#E0E1DD] px-4 py-2 rounded-lg hover:bg-[#1B263B] transition">
                Add Work
              </button>
            </div>
          </div>

          {/* Members + Goals */}
          <div className="space-y-6">
            {/* Members */}
            <div className="bg-white rounded-2xl shadow p-6 border border-[#778DA9]/20">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-[#1B263B]">
                  Members
                </h3>
                <button className="text-sm text-[#415A77] hover:text-[#1B263B]">
                  View all
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-[#778DA9]/30 rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">
                  HS
                </div>
                <button className="bg-[#E0E1DD] border border-[#778DA9]/30 p-2 rounded-full hover:bg-[#778DA9]/20 transition">
                  <PlusCircle size={16} className="text-[#415A77]" />
                </button>
              </div>
            </div>

            {/* Goals */}
            <div className="bg-white rounded-2xl shadow p-6 border border-[#778DA9]/20">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-[#1B263B]">Goals</h3>
                <button className="text-sm text-[#415A77] hover:text-[#1B263B]">
                  Create goal
                </button>
              </div>
              <p className="text-sm text-[#415A77] mb-4">
                This team hasn’t created any goals yet.
              </p>

              <div className="bg-[#E0E1DD]/60 rounded-full h-2 mb-2">
                <div className="bg-[#415A77] h-2 w-[10%] rounded-full"></div>
              </div>
              <p className="text-xs text-[#415A77]">On track (0%)</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
