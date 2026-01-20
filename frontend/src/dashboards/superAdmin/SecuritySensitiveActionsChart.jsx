import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function SecuritySensitiveActionsChart({ data }) {
  if (!data?.length)
    return <Card title="Security Sensitive Actions"><EmptyState /></Card>;

  return (
    <Card title="Security Sensitive Actions">
      <ResponsiveContainer height={260}>
        <BarChart data={data}>
          <XAxis dataKey="action" />
          <Tooltip />
          <Bar dataKey="count" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
