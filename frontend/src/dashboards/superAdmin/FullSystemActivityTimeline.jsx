import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function FullSystemActivityTimeline({ data }) {
  if (!data?.length)
    return <Card title="System Activity Timeline"><EmptyState /></Card>;

  return (
    <Card title="System Activity Timeline">
      <ResponsiveContainer height={260}>
        <LineChart data={data}>
          <XAxis dataKey="time" />
          <Tooltip />
          <Line dataKey="count" stroke="#4f46e5" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}

