import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function TeamAttendanceComparisonChart({ data }) {
  if (!data?.length)
    return <Card title="Team Attendance"><EmptyState /></Card>;

  return (
    <Card title="Team Attendance Comparison">
      <ResponsiveContainer height={260}>
        <BarChart data={data}>
          <XAxis dataKey="employeeName" />
          <Tooltip />
          <Bar dataKey="presentDays" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
