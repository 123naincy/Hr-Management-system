import { useEffect, useState } from "react";
import { getMyLeaves, getPendingApprovals } from "../../services/leave.service";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

import ApplyLeaveForm from "./ApplyLeaveForm";
import LeaveHistoryTable from "./LeaveHistoryTable";
import LeaveApprovalQueue from "./LeaveApprovalQueue";

export default function LeavePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMyLeaves(), getPendingApprovals()])
      .then(([myLeaves, approvals]) => {
        setData({
          myLeaves: myLeaves.data,
          approvals: approvals.data,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!data) return <EmptyState />;

  return (
    <div className="page-container">
      <h1>Leave Management</h1>

      <ApplyLeaveForm />

      <LeaveHistoryTable leaves={data.myLeaves} />

      <LeaveApprovalQueue requests={data.approvals} />
    </div>
  );
}
