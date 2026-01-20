import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import ChartContainer from "./ChartContainer";
import EmptyState from "../common/EmptyState";

export default function BarChart({
  title,
  data,
  xKey,
  yKey,
  color = "#4f46e5",
}) {
  if (!data?.length)
    return <ChartContainer title={title}><EmptyState /></ChartContainer>;

  return (
    <ChartContainer title={title}>
      <ResponsiveContainer height={260}>
        <ReBarChart data={data}>
          <XAxis dataKey={xKey} />
          <Tooltip />
          <Bar dataKey={yKey} fill={color} radius={[4, 4, 0, 0]} />
        </ReBarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
