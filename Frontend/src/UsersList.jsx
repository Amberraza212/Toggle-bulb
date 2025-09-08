import { useEffect, useState } from "react";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "" });

  // ✅ Fetch users
  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // ✅ Add user
  const addUser = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser)
    })
      .then(res => res.json())
      .then(user => {
        setUsers([...users, user]);
        setNewUser({ name: "", email: "" });
      });
  };

  // ✅ Update user
  const updateUser = (id) => {
    const name = prompt("Enter new name:");
    const email = prompt("Enter new email:");

    fetch(`http://localhost:5000/api/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    })
      .then(res => res.json())
      .then(updated => {
        setUsers(users.map(u => (u.id === id ? updated : u)));
      });
  };

  // ✅ Delete user
  const deleteUser = (id) => {
    fetch(`http://localhost:5000/api/users/${id}`, { method: "DELETE" })
      .then(() => setUsers(users.filter(u => u.id !== id)));
  };

  return (
    <div>
      <h2>👥 Users Table</h2>

      {/* Add New User Form */}
      <form onSubmit={addUser}>
        <input
          type="text"
          placeholder="Name"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
        />
        <button type="submit">Add User</button>
      </form>

      {/* Users Table */}
      <table border="1" cellPadding="8" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => updateUser(u.id)}>✏️ Edit</button>
                <button onClick={() => deleteUser(u.id)}>❌ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersList;