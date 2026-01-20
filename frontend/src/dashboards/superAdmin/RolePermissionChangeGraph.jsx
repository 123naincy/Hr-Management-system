import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function RolePermissionChangeGraph({ data }) {
  if (!data?.length)
    return <Card title="Role & Permission Changes"><EmptyState /></Card>;

  return (
    <Card title="Role & Permission Changes">
      <ResponsiveContainer height={260}>
        <BarChart data={data}>
          <XAxis dataKey="role" />
          <Tooltip />
          <Bar dataKey="changes" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
