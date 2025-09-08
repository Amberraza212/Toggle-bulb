import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [users, setUsers] = useState([]); // external API users

  // ✅ Fetch tasks from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/tasks")
      .then((res) => res.json())
      .then((data) => {
        console.log("✅ Tasks fetched:", data); // debug log
        setTasks(data);
      });
  }, []);

  // ✅ Fetch users from external API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        console.log("🌍 Users fetched:", data); // debug log
        setUsers(data);
      });
  }, []);

  // ✅ Add task
  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    })
      .then((res) => res.json())
      .then((task) => {
        setTasks([...tasks, task]);
        setNewTask("");
      });
  };

  // ✅ Update task
  const updateTask = (id, oldTitle) => {
    const newTitle = prompt("New title:", oldTitle);
    if (!newTitle) return;

    fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((t) => (t.id === id ? updated : t)));
      });
  };

  // ✅ Delete task
  const deleteTask = (id) => {
    fetch(`http://localhost:5000/api/tasks/${id}`, { method: "DELETE" }).then(() =>
      setTasks(tasks.filter((t) => t.id !== id))
    );
  };

  return (
    <div>
      <h1>📝 Task Manager API Example</h1>

      {/* Add Task Form */}
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="New task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      {/* ✅ Tasks Table */}
      <h2>📊 Tasks (Backend API)</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Task Title</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>
                <button onClick={() => updateTask(task.id, task.title)}>✏️ Edit</button>
                <button onClick={() => deleteTask(task.id)}>❌ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Users Table */}
      <h2>🌍 Users (External API)</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;