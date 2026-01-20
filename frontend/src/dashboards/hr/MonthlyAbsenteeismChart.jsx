import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function MonthlyAbsenteeismChart({ data }) {
  if (!data?.length)
    return <Card title="Monthly Absenteeism"><EmptyState /></Card>;

  return (
    <Card title="Monthly Absenteeism">
      <ResponsiveContainer height={260}>
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <Tooltip />
          <Bar dataKey="absentCount" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
