import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiUsers, FiMail, FiBox, FiLogOut, FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

// Single-file Admin Dashboard + Sidebar (TailwindCSS)
// - Invite full-width at top
// - Mixed inputs: dark card headers, light inputs
// - Responsive layout
// - Hooks for API calls are stubbed to API_BASE

const API_BASE = process.env.REACT_APP_API_BASE || "http://127.0.0.1:9090/api";

function Sidebar({ onNavigate }) {
  return (
    <aside className="w-72 bg-[#0D1B2A] text-[#E0E1DD] min-h-screen p-6 hidden lg:block">
      <div className="mb-8">
        <div className="text-2xl font-bold mb-1">TaskFlow</div>
        <div className="text-sm text-[#778DA9]">Admin Console</div>
      </div>

      <nav className="space-y-2">
        <button onClick={() => onNavigate("dashboard")} className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#112233]/40">
          <FiUsers /> <span>Dashboard</span>
        </button>
        <button onClick={() => onNavigate("projects")} className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#112233]/40">
          <FiBox /> <span>Projects</span>
        </button>
        <button onClick={() => onNavigate("team")} className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#112233]/40">
          <FiUsers /> <span>Team</span>
        </button>
        <button onClick={() => onNavigate("messages")} className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#112233]/40">
          <FiMail /> <span>Messages</span>
        </button>
        <div className="mt-6 border-t border-[#1B263B] pt-4 text-sm text-[#778DA9]">Quick actions</div>
        <button onClick={() => onNavigate("invite")} className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#112233]/40 mt-2">
          <FiPlus /> <span>Invite Member</span>
        </button>
      </nav>

      <div className="mt-auto text-xs text-[#778DA9] pt-6">© TaskFlow • Admin</div>
    </aside>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [section, setSection] = useState("dashboard");

  // Invite
  const [github, setGithub] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteLoading, setInviteLoading] = useState(false);

  // Project
  const [project, setProject] = useState({ name: "", description: "", repo: "", deadline: "" });
  const [projectLoading, setProjectLoading] = useState(false);

  // Task
  const [task, setTask] = useState({ title: "", desc: "", assignee: "" });
  const [taskLoading, setTaskLoading] = useState(false);

  // Messaging
  const [message, setMessage] = useState({ to: "", text: "" });
  const [messageLoading, setMessageLoading] = useState(false);

  // Users
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Fetch users for selects and list
  async function fetchUsers() {
    setLoadingUsers(true);
    try {
      const res = await fetch(`${API_BASE}/users`);
      if (!res.ok) throw new Error("Failed to fetch users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
      // fallback: keep empty
    } finally {
      setLoadingUsers(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  // Invite handler
  const handleInvite = async () => {
    if (!github.trim()) return alert("Enter GitHub username");
    setInviteLoading(true);
    try {
      const res = await fetch(`${API_BASE}/invite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ github_username: github.trim(), sender_email: inviteEmail || "admin@taskflow.com" }),
      });
      if (!res.ok) throw new Error("Invite failed");
      alert("Invite sent — saved to DB (pending)");
      setGithub("");
      setInviteEmail("");
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Error sending invite — check server console");
    } finally {
      setInviteLoading(false);
    }
  };

  // Add project
  const handleAddProject = async () => {
    if (!project.name.trim()) return alert("Project name required");
    setProjectLoading(true);
    try {
      const res = await fetch(`${API_BASE}/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
      });
      if (!res.ok) throw new Error("Project failed");
      alert("Project created");
      setProject({ name: "", description: "", repo: "", deadline: "" });
    } catch (err) {
      console.error(err);
      alert("Error creating project");
    } finally {
      setProjectLoading(false);
    }
  };

  // Assign task
  const handleAssignTask = async () => {
    if (!task.title.trim() || !task.assignee) return alert("Task title and assignee required");
    setTaskLoading(true);
    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task.title, description: task.desc, assignee: task.assignee }),
      });
      if (!res.ok) throw new Error("Assign failed");
      alert("Task assigned to user");
      setTask({ title: "", desc: "", assignee: "" });
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Error assigning task");
    } finally {
      setTaskLoading(false);
    }
  };

  // Send message
  const handleSendMessage = async () => {
    if (!message.to || !message.text.trim()) return alert("Select user and type message");
    setMessageLoading(true);
    try {
      const res = await fetch(`${API_BASE}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: message.to, text: message.text }),
      });
      if (!res.ok) throw new Error("Message failed");
      alert("Message sent");
      setMessage({ to: "", text: "" });
    } catch (err) {
      console.error(err);
      alert("Error sending message");
    } finally {
      setMessageLoading(false);
    }
  };

  // Delete user action (soft-delete prompt)
  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete user permanently?")) return;
    try {
      const res = await fetch(`${API_BASE}/users/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      alert("User removed");
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Error deleting user");
    }
  };

  // small helper to render header greeting
  const greet = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="flex min-h-screen bg-[#E0E1DD] text-[#0D1B2A]">
      <Sidebar onNavigate={(s) => setSection(s)} />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">{greet()} Admin 👑</h1>
            <p className="text-sm text-[#415A77]">Manage projects, invites and your team</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => { /* TODO: sign out */ navigate('/admin-login'); }} className="bg-[#415A77] text-[#E0E1DD] px-4 py-2 rounded-lg shadow">
              <FiLogOut className="inline mr-2"/> Logout
            </button>
          </div>
        </div>

        {/* Invite (full width, top) */}
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-[#E8F1FA] to-[#DCE9F8] p-6 rounded-2xl shadow mb-6 border border-[#BFD8F1]/40">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-[#0D1B2A]">Invite a team member</h3>
              <p className="text-sm text-[#415A77]">Enter GitHub username and optional email — we'll save the invite for tracking.</p>
            </div>

            <div className="flex gap-3 w-full lg:w-auto">
              <input value={github} onChange={(e)=>setGithub(e.target.value)} placeholder="GitHub username (e.g. octocat)" className="w-full lg:w-64 p-3 rounded-lg border border-[#778DA9]/40 focus:outline-none" />
              <input value={inviteEmail} onChange={(e)=>setInviteEmail(e.target.value)} placeholder="Email (optional)" className="w-full lg:w-64 p-3 rounded-lg border border-[#778DA9]/40 focus:outline-none" />
              <button onClick={handleInvite} disabled={inviteLoading} className="bg-[#415A77] text-white px-4 py-2 rounded-lg hover:bg-[#1B263B] transition">
                {inviteLoading ? 'Sending...' : 'Send Invite'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Grid: Projects / Assign Task / Messages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Projects */}
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl p-6 shadow border">
            <h4 className="text-xl font-semibold mb-3">Add Project</h4>
            <input placeholder="Project name" value={project.name} onChange={(e)=>setProject({...project,name:e.target.value})} className="w-full p-3 rounded-lg border border-[#778DA9]/30 mb-2" />
            <input placeholder="GitHub repo link" value={project.repo} onChange={(e)=>setProject({...project,repo:e.target.value})} className="w-full p-3 rounded-lg border border-[#778DA9]/30 mb-2" />
            <textarea placeholder="Short description" value={project.description} onChange={(e)=>setProject({...project,description:e.target.value})} className="w-full p-3 rounded-lg border border-[#778DA9]/30 mb-2" rows={3} />
            <div className="flex items-center gap-3">
              <input type="date" value={project.deadline} onChange={(e)=>setProject({...project,deadline:e.target.value})} className="p-2 rounded-lg border border-[#778DA9]/30" />
              <button onClick={handleAddProject} disabled={projectLoading} className="ml-auto bg-[#415A77] text-white px-4 py-2 rounded-lg">
                {projectLoading ? 'Creating...' : 'Create Project'}
              </button>
            </div>
          </motion.section>

          {/* Assign Task */}
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl p-6 shadow border">
            <h4 className="text-xl font-semibold mb-3">Assign Task</h4>
            <input placeholder="Task title" value={task.title} onChange={(e)=>setTask({...task,title:e.target.value})} className="w-full p-3 rounded-lg border border-[#778DA9]/30 mb-2" />
            <textarea placeholder="Task description" value={task.desc} onChange={(e)=>setTask({...task,desc:e.target.value})} className="w-full p-3 rounded-lg border border-[#778DA9]/30 mb-2" rows={3} />
            <select value={task.assignee} onChange={(e)=>setTask({...task,assignee:e.target.value})} className="w-full p-3 rounded-lg border border-[#778DA9]/30 mb-2">
              <option value="">Select assignee</option>
              {users.map(u=> <option key={u.id} value={u.id}>{u.name || u.email}</option>)}
            </select>
            <div className="flex gap-2">
              <button onClick={handleAssignTask} disabled={taskLoading} className="bg-[#2C7BE5] text-white px-4 py-2 rounded-lg">{taskLoading? 'Assigning...':'Assign Task'}</button>
              <button onClick={()=>{ setTask({title:'',desc:'',assignee:''})}} className="bg-[#E6F0FF] text-[#0D1B2A] px-4 py-2 rounded-lg">Clear</button>
            </div>
          </motion.section>

          {/* Messages */}
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl p-6 shadow border">
            <h4 className="text-xl font-semibold mb-3">Send Message</h4>
            <select value={message.to} onChange={(e)=>setMessage({...message,to:e.target.value})} className="w-full p-3 rounded-lg border border-[#778DA9]/30 mb-2">
              <option value="">Select user</option>
              {users.map(u => <option key={u.id} value={u.id}>{u.name || u.email}</option>)}
            </select>
            <textarea placeholder="Write a private message..." value={message.text} onChange={(e)=>setMessage({...message,text:e.target.value})} className="w-full p-3 rounded-lg border border-[#778DA9]/30 mb-2" rows={4} />
            <div className="flex gap-2">
              <button onClick={handleSendMessage} disabled={messageLoading} className="bg-[#415A77] text-white px-4 py-2 rounded-lg">{messageLoading? 'Sending...':'Send'}</button>
              <button onClick={()=>setMessage({to:'',text:''})} className="bg-[#E6F0FF] text-[#0D1B2A] px-4 py-2 rounded-lg">Clear</button>
            </div>
          </motion.section>
        </div>

        {/* User List (light blue cards) */}
        <section className="mt-8">
          <h3 className="text-2xl font-semibold mb-4">Team Members</h3>

          {loadingUsers ? (
            <p>Loading users...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {users.map(u => (
                <div key={u.id} className="p-4 rounded-2xl bg-gradient-to-br from-[#EAF4FF] to-[#DCEFFB] border shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-lg">{u.name || u.email}</h4>
                      <p className="text-sm text-[#415A77]">Roll: {u.roll || "—"}</p>
                    </div>
                    <div className="text-sm text-[#415A77]">{u.projects || 0} projects</div>
                  </div>

                  <p className="mt-3 text-sm text-[#0D1B2A]">Skills: {u.skills || "Not provided"}</p>

                  <div className="mt-4 flex gap-2">
                    <a href={u.github} target="_blank" rel="noreferrer" className="text-sm underline text-[#1B63A8]">View GitHub</a>
                    <button onClick={() => handleDeleteUser(u.id)} className="ml-auto bg-red-500 text-white px-3 py-1 rounded-lg">Delete</button>
                  </div>
                </div>
              ))}

              {users.length === 0 && <div className="p-6 bg-white rounded-2xl">No users yet. Invite team members to populate this list.</div>}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
