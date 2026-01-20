import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import ChartContainer from "./ChartContainer";
import EmptyState from "../common/EmptyState";

export default function DonutChart({
  title,
  data,
  valueKey,
  colors = [],
}) {
  if (!data?.length)
    return <ChartContainer title={title}><EmptyState /></ChartContainer>;

  return (
    <ChartContainer title={title}>
      <ResponsiveContainer height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey={valueKey}
            innerRadius={55}
            outerRadius={85}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
