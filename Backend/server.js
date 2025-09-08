import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ In-memory tasks
let tasks = [
  { id: 1, title: "Learn React" },
  { id: 2, title: "Practice APIs" },
];

// ✅ GET all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// ✅ POST new task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const newTask = { id: Date.now(), title };
  tasks.push(newTask);
  res.json(newTask);
});

// ✅ PUT update task
app.put("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { title } = req.body;
  const task = tasks.find((t) => t.id == id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  task.title = title;
  res.json(task);
});

// ✅ DELETE task
app.delete("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter((t) => t.id != id);
  res.json({ message: "Task deleted" });
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});