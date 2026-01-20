import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

const COLORS = ["#4f46e5", "#94a3b8", "#c7d2fe"];

export default function TeamAvailabilityDonutChart({ data }) {
  if (!data?.length)
    return <Card title="Team Availability"><EmptyState /></Card>;

  return (
    <Card title="Team Availability">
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
