export default function LeaveDetailsModal({ leave, onClose }) {
  if (!leave) return null;

  return (
    <div className="modal">
      <h3>Leave Details</h3>
      <p>Employee: {leave.employeeName}</p>
      <p>Reason: {leave.reason}</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}
