// Import express library
const express = require("express");

// Create an express app
const app = express();

// Middleware: allows reading JSON body in POST requests
app.use(express.json());

// Temporary storage for tasks (will reset if server restarts)
let tasks = [];

// GET all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// POST a new task
app.post("/api/tasks", (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || !priority) {
    return res.status(400).json({ error: "Title and priority are required" });
  }

  const newTask = {
    taskId: "TASK-" + Date.now(),
    title,
    description: description || "",
    priority,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
