import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function DepartmentHeadcountChart({ data }) {
  if (!data?.length)
    return <Card title="Department Headcount"><EmptyState /></Card>;

  return (
    <Card title="Department Headcount">
      <ResponsiveContainer height={260}>
        <BarChart data={data} layout="vertical">
          <XAxis type="number" />
          <Tooltip />
          <Bar dataKey="count" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
