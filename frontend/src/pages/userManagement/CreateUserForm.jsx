import { useState } from "react";
import { createUser } from "../../services/admin.service";

export default function CreateUserForm() {
  const [form, setForm] = useState({ name: "", email: "", role: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createUser(form);
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>Create User</h3>

      <input placeholder="Name" required onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />

      <select required onChange={(e) => setForm({ ...form, role: e.target.value })}>
        <option value="">Select Role</option>
        <option value="EMPLOYEE">Employee</option>
        <option value="MANAGER">Manager</option>
        <option value="HR">HR</option>
      </select>

      <button type="submit">Create</button>
    </form>
  );
}
