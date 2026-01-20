import { assignRole } from "../../services/admin.service";

export default function RoleAssignmentModal({ user, onClose }) {
  if (!user) return null;

  return (
    <div className="modal">
      <h3>Assign Role</h3>
      <button onClick={() => assignRole(user.id, "MANAGER")}>Make Manager</button>
      <button onClick={onClose}>Close</button>
    </div>
  );
}
