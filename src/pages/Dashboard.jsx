import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Header from "../components/Header";
import ProjectCard from "../components/ProjectCard";
import PeopleCard from "../components/PeopleCard";
import LearnTaskFlow from "../components/LearnTaskFlow";

export default function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [githubUsername, setGithubUsername] = useState("");

  const API_BASE = "http://127.0.0.1:8080/api"; // ✅ Backend base URL

  // ✅ Fetch tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_BASE}/tasks`);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ Add Task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) {
      alert("Task title is required!");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });

      if (res.ok) {
        const added = await res.json();
        setTasks((prev) => [added, ...prev]);
        setNewTask({ title: "", description: "" });
        alert("✅ Task added successfully!");
      } else {
        alert("❌ Failed to add task");
      }
    } catch (err) {
      console.error("Add Task Error:", err);
      alert("⚠️ Error while adding task.");
    }
  };

  // ✅ Delete Task
  const handleDeleteTask = async (id) => {
    try {
      await fetch(`${API_BASE}/tasks/${id}`, { method: "DELETE" });
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Delete Task Error:", err);
    }
  };

  // ✅ Complete Task
  const handleCompleteTask = async (id) => {
    try {
      await fetch(`${API_BASE}/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "completed" }),
      });
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: "completed" } : t))
      );
    } catch (err) {
      console.error("Complete Task Error:", err);
    }
  };

  // ✅ Send GitHub Invite
  const handleSendInvite = async () => {
    if (!githubUsername.trim()) {
      alert("Please enter a GitHub username");
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/invite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          github_username: githubUsername,
          sender_email: "user@example.com", // Replace later with actual user email
        }),
      });

      if (response.ok) {
        alert("✅ Invite sent successfully!");
        setShowInviteModal(false);
        setGithubUsername("");
      } else {
        alert("❌ Failed to send invite.");
      }
    } catch (err) {
      console.error("Invite Error:", err);
      alert("⚠️ Error while sending invite.");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#E0E1DD] text-[#0D1B2A] font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col p-8 overflow-y-auto">
        <Header />

        {/* Dashboard Header */}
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

        {/* Add Task Form */}
        <section className="bg-white shadow-sm rounded-2xl p-6 mb-6 border border-[#778DA9]/30">
          <h3 className="text-xl font-semibold mb-4 text-[#1B263B]">
            Add New Task
          </h3>
          <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="flex-1 border border-[#778DA9]/40 rounded-lg p-3 focus:outline-none focus:border-[#415A77]"
            />
            <input
              type="text"
              placeholder="Task description (optional)"
              value={newTask.description}
              onChange={(e) =>
                setNewTask({ ...newTask, description: e.target.value })
              }
              className="flex-1 border border-[#778DA9]/40 rounded-lg p-3 focus:outline-none focus:border-[#415A77]"
            />
            <button
              type="submit"
              className="bg-[#415A77] text-[#E0E1DD] px-5 py-2 rounded-lg hover:bg-[#1B263B] transition"
            >
              Add Task
            </button>
          </form>
        </section>

        {/* Tasks Section */}
        <section className="bg-white shadow-sm rounded-2xl p-6 mb-6 border border-[#778DA9]/30">
          <h3 className="text-xl font-semibold mb-4 text-[#1B263B]">My Tasks</h3>
          {loading ? (
            <p className="text-[#415A77] animate-pulse">Refreshing tasks...</p>
          ) : tasks.length > 0 ? (
            <ul className="space-y-3">
              {tasks.map((t) => (
                <li
                  key={t.id}
                  className="flex justify-between items-center bg-[#E0E1DD] rounded-lg p-4 hover:bg-[#778DA9]/20 transition"
                >
                  <div>
                    <h4 className="font-medium text-[#0D1B2A]">{t.title}</h4>
                    <p className="text-sm text-[#415A77]">
                      {t.description || "No description"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleCompleteTask(t.id)}
                      className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700 transition"
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => handleDeleteTask(t.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p>No tasks found.</p>
          )}
        </section>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ProjectCard />
          <PeopleCard onInviteClick={() => setShowInviteModal(true)} />
        </div>

        <div className="bg-[#1B263B] text-[#E0E1DD] rounded-2xl p-6 shadow-lg">
          <LearnTaskFlow />
        </div>
      </main>

      {/* ✅ Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-96">
            <h3 className="text-xl font-semibold text-[#0D1B2A] mb-4">
              Invite via GitHub
            </h3>

            <input
              type="text"
              placeholder="Enter your friend's GitHub username"
              value={githubUsername}
              onChange={(e) => setGithubUsername(e.target.value)}
              className="w-full border border-[#778DA9]/40 rounded-lg p-3 mb-4 focus:outline-none focus:border-[#415A77]"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowInviteModal(false)}
                className="bg-gray-300 text-[#1B263B] px-4 py-2 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSendInvite}
                className="bg-[#415A77] text-[#E0E1DD] px-4 py-2 rounded-lg hover:bg-[#1B263B] transition"
              >
                Send Invite
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
