import { approveLeave, rejectLeave } from "../../services/leave.service";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function LeaveApprovalQueue({ requests }) {
  if (!requests?.length)
    return <Card title="Pending Approvals"><EmptyState /></Card>;

  return (
    <Card title="Leave Approval Queue">
      {requests.map((r) => (
        <div key={r.id} className="approval-row">
          <span>{r.employeeName}</span>
          <button onClick={() => approveLeave(r.id)}>Approve</button>
          <button onClick={() => rejectLeave(r.id)}>Reject</button>
        </div>
      ))}
    </Card>
  );
}
