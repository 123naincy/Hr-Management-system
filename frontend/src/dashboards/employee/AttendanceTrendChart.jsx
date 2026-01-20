import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function AttendanceTrendChart({ data }) {
  if (!data?.length) return <Card title="Attendance Trend"><EmptyState /></Card>;

  return (
    <Card title="Attendance Trend">
      <ResponsiveContainer height={250}>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="hours" stroke="#4f46e5" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
