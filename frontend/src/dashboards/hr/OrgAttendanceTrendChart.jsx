import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function OrgAttendanceTrendChart({ data }) {
  if (!data?.length)
    return <Card title="Organization Attendance"><EmptyState /></Card>;

  return (
    <Card title="Organization Attendance Trend">
      <ResponsiveContainer height={260}>
        <LineChart data={data}>
          <XAxis dataKey="period" />
          <YAxis unit="%" />
          <Tooltip />
          <Line dataKey="attendancePercent" stroke="#4f46e5" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
