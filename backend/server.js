import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pkg from "pg";

dotenv.config();

const app = express();

// ✅ Middleware setup
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"], // allow both frontend URLs
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
    credentials: true,
  })
);

// ✅ PostgreSQL Connection
const { Pool } = pkg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// ✅ Test DB connection before starting server
async function connectDB() {
  try {
    await pool.connect();
    console.log("✅ Connected to PostgreSQL successfully!");
  } catch (err) {
    console.error("❌ PostgreSQL connection error:", err.message);
    process.exit(1); // Stop if DB fails
  }
}
connectDB();

// ===============================
// 🚀 ROUTES START
// ===============================

// ✅ Default route
app.get("/", (req, res) => {
  res.send("🚀 TaskFlow backend is running perfectly on port 7000!");
});

// ✅ Health check route
app.get("/health", async (req, res) => {
  try {
    const dbRes = await pool.query("SELECT NOW()");
    res.status(200).json({
      status: "✅ Backend and DB running perfectly!",
      timestamp: dbRes.rows[0].now,
    });
  } catch (err) {
    res.status(500).json({
      status: "❌ DB connection failed",
      error: err.message,
    });
  }
});

// =====================================
// ✅ TASK MANAGEMENT ROUTES
// =====================================

// ✅ Get all tasks
app.get("/api/tasks", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM tasks ORDER BY id DESC");
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching tasks:", err.message);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// ✅ Create a new task
app.post("/api/tasks", async (req, res) => {
  const { title, description, status } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Task title is required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO tasks (title, description, status) VALUES ($1, $2, $3) RETURNING *",
      [title.trim(), description || "", status || "pending"]
    );
    console.log("✅ Task added:", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error inserting task:", err.message);
    res.status(500).json({ error: "Failed to add task" });
  }
});

// ✅ Update task status
app.put("/api/tasks/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const result = await pool.query(
      "UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    console.log(`✅ Task ${id} status updated to ${status}`);
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error updating task:", err.message);
    res.status(500).json({ error: "Failed to update task" });
  }
});

// ✅ Delete task
app.delete("/api/tasks/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    console.log(`🗑️ Task ${id} deleted`);
    res.status(200).json({ message: "Task deleted successfully!" });
  } catch (err) {
    console.error("❌ Error deleting task:", err.message);
    res.status(500).json({ error: "Failed to delete task" });
  }
});

// =====================================
// ✅ GITHUB INVITE ROUTES
// =====================================

// ✅ Create a new invite
app.post("/api/invite", async (req, res) => {
  const { github_username, sender_email } = req.body;
  console.log("📩 Received invite request:", req.body);

  if (!github_username || github_username.trim() === "") {
    return res.status(400).json({ error: "GitHub username is required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO invites (github_username, sender_email, status) VALUES ($1, $2, $3) RETURNING *",
      [github_username.trim(), sender_email || "unknown@example.com", "pending"]
    );

    console.log("✅ Invite inserted:", result.rows[0]);
    res.status(201).json({
      message: "Invite created successfully!",
      invite: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Error creating invite:", err.message);
    res.status(500).json({ error: "Failed to create invite" });
  }
});

// ✅ Get all invites
app.get("/api/invites", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM invites ORDER BY created_at DESC"
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching invites:", err.message);
    res.status(500).json({ error: "Failed to fetch invites" });
  }
});

// =====================================
// ✅ PROJECT MANAGEMENT ROUTES (for Admin)
// =====================================

// ✅ Create new project
app.post("/api/projects", async (req, res) => {
  const { title, description } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Project title is required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO projects (title, description) VALUES ($1, $2) RETURNING *",
      [title.trim(), description || ""]
    );
    console.log("✅ Project added:", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error inserting project:", err.message);
    res.status(500).json({ error: "Failed to add project" });
  }
});

// ✅ Get all projects
app.get("/api/projects", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM projects ORDER BY id DESC");
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching projects:", err.message);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// ✅ Delete a project
app.delete("/api/projects/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM projects WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Project not found" });
    }

    console.log(`🗑️ Project ${id} deleted`);
    res.status(200).json({ message: "Project deleted successfully!" });
  } catch (err) {
    console.error("❌ Error deleting project:", err.message);
    res.status(500).json({ error: "Failed to delete project" });
  }
});

// ===============================
// ✅ INVALID ROUTE HANDLER
// ===============================
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ===============================
// ✅ START SERVER
// ===============================
const PORT = process.env.PORT || 7000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Express is actually running at http://127.0.0.1:${PORT}`);
});
