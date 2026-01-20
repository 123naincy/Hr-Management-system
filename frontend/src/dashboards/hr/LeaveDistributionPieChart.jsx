import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

const COLORS = ["#4f46e5", "#94a3b8", "#c7d2fe", "#e2e8f0"];

export default function LeaveDistributionPieChart({ data }) {
  if (!data?.length)
    return <Card title="Leave Distribution"><EmptyState /></Card>;

  return (
    <Card title="Leave Distribution">
      <ResponsiveContainer height={260}>
        <PieChart>
          <Pie data={data} dataKey="count" innerRadius={55}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
