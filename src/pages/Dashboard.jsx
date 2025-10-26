import React from "react";
import Sidebar from "../components/sidebar";
import Header from "../components/Header";
import TaskList from "../components/TaskList";
import ProjectCard from "../components/ProjectCard";
import PeopleCard from "../components/PeopleCard";
import LearnTaskFlow from "../components/LearnTaskFlow";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 p-6">
        <Header />
        
        <section className="bg-white shadow-sm rounded-2xl p-6 mb-6">
          <TaskList />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ProjectCard />
          <PeopleCard />
        </div>

        <LearnTaskFlow />
      </main>
    </div>
  );
}
