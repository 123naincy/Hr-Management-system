import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function AccountStatusBarChart({ data }) {
  if (!data?.length)
    return <Card title="Account Status"><EmptyState /></Card>;

  return (
    <Card title="Account Status">
      <ResponsiveContainer height={260}>
        <BarChart data={data}>
          <XAxis dataKey="status" />
          <Tooltip />
          <Bar dataKey="count" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
