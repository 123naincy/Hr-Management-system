import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function RoleWiseActivityComparisonChart({ data }) {
  if (!data?.length)
    return <Card title="Role-wise Activity"><EmptyState /></Card>;

  return (
    <Card title="Role-wise Activity Comparison">
      <ResponsiveContainer height={260}>
        <BarChart data={data}>
          <XAxis dataKey="role" />
          <Tooltip />
          <Bar dataKey="count" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
