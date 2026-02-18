import { useEffect, useState } from "react";
// import BackButton from "../components/BackButton";
import {
  getCustomers,
  addCustomer,
  deleteCustomer,
  updateCustomer,
} from "../api/customerApi";

export default function UserDashboard() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState(null);

  const loadCustomers = async () => {
    const res = await getCustomers();
    setCustomers(res.data);
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await updateCustomer(editId, { name, age });
      setEditId(null);
    } else {
      await addCustomer({ name, age });
    }

    setName("");
    setAge("");
    loadCustomers();
  };

  const startEdit = (c) => {
    setEditId(c._id);
    setName(c.name);
    setAge(c.age);
  };

  return (
    <div style={{ padding: 20 }}>
      {/* <BackButton /> */}
      <h2>User Dashboard</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Customer name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <table border="1" cellPadding="10" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.age}</td>
              <td>
                <button onClick={() => startEdit(c)}>✏️</button>
                <button onClick={() => deleteCustomer(c._id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
