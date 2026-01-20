import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function LoginActivityTimeline({ data }) {
  if (!data?.length) return <Card title="Login Activity"><EmptyState /></Card>;

  return (
    <Card title="Login Activity">
      <ResponsiveContainer height={250}>
        <AreaChart data={data}>
          <XAxis dataKey="time" />
          <Tooltip />
          <Area dataKey="count" fill="#c7d2fe" stroke="#4f46e5" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
