import { useState } from "react";
import { applyLeave } from "../../services/leave.service";

export default function ApplyLeaveForm() {
  const [form, setForm] = useState({ type: "", from: "", to: "", reason: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await applyLeave(form);
    setSubmitted(true);
  };

  if (submitted) return <p>Leave request submitted.</p>;

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>Apply Leave</h3>

      <select required onChange={(e) => setForm({ ...form, type: e.target.value })}>
        <option value="">Select Leave Type</option>
        <option value="CASUAL">Casual</option>
        <option value="SICK">Sick</option>
        <option value="PAID">Paid</option>
      </select>

      <input type="date" required onChange={(e) => setForm({ ...form, from: e.target.value })} />
      <input type="date" required onChange={(e) => setForm({ ...form, to: e.target.value })} />

      <textarea
        placeholder="Reason"
        required
        onChange={(e) => setForm({ ...form, reason: e.target.value })}
      />

      <button type="submit">Submit</button>
    </form>
  );
}
