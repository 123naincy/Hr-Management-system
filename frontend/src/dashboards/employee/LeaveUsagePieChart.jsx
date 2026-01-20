import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

const COLORS = ["#4f46e5", "#94a3b8", "#c7d2fe"];

export default function LeaveUsagePieChart({ data }) {
  if (!data?.length) return <Card title="Leave Usage"><EmptyState /></Card>;

  return (
    <Card title="Leave Usage">
      <ResponsiveContainer height={250}>
        <PieChart>
          <Pie data={data} dataKey="count" innerRadius={50}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
