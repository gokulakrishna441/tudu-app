import { useEffect, useState } from "react";
import { fetchUsers, updateUser, deleteUser } from "../api/adminApi";
import BackButton from "../components/BackButton";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await fetchUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleUpdate = async (id, email, role) => {
    await updateUser(id, { email, role });
    loadUsers();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this user?")) {
      await deleteUser(id);
      loadUsers();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <BackButton />
      <h2>Admin Dashboard</h2>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Email</th>
            <th>Role</th>
            <th>Last Login</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>
                <input
                  defaultValue={u.email}
                  onBlur={(e) =>
                    handleUpdate(u._id, e.target.value, u.role)
                  }
                />
              </td>

              <td>
                <select
                  defaultValue={u.role}
                  onChange={(e) =>
                    handleUpdate(u._id, u.email, e.target.value)
                  }
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </td>

              <td>
                {u.lastLoginAt
                  ? new Date(u.lastLoginAt).toLocaleString()
                  : "-"}
              </td>

              <td>
                <button onClick={() => handleDelete(u._id)}>
                  ❌ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
