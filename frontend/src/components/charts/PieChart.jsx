import {
  PieChart as RePieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import ChartContainer from "./ChartContainer";
import EmptyState from "../common/EmptyState";

export default function PieChart({
  title,
  data,
  labelKey,
  valueKey,
  colors = [],
}) {
  if (!data?.length)
    return <ChartContainer title={title}><EmptyState /></ChartContainer>;

  return (
    <ChartContainer title={title}>
      <ResponsiveContainer height={260}>
        <RePieChart>
          <Pie data={data} dataKey={valueKey} nameKey={labelKey}>
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </RePieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
