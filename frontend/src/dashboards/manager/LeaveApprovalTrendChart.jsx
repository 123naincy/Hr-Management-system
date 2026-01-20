import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function LeaveApprovalTrendChart({ data }) {
  if (!data?.length)
    return <Card title="Leave Approval Trend"><EmptyState /></Card>;

  return (
    <Card title="Leave Approval Trend">
      <ResponsiveContainer height={260}>
        <LineChart data={data}>
          <XAxis dataKey="period" />
          <Tooltip />
          <Line dataKey="approvedCount" stroke="#4f46e5" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
