import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function UserGrowthLineChart({ data }) {
  if (!data?.length)
    return <Card title="User Growth"><EmptyState /></Card>;

  return (
    <Card title="User Growth Over Time">
      <ResponsiveContainer height={260}>
        <LineChart data={data}>
          <XAxis dataKey="period" />
          <Tooltip />
          <Line dataKey="count" stroke="#4f46e5" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
