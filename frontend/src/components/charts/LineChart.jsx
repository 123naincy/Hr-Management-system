import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import ChartContainer from "./ChartContainer";
import EmptyState from "../common/EmptyState";

export default function LineChart({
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
        <ReLineChart data={data}>
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip />
          <Line dataKey={yKey} stroke={color} strokeWidth={2} />
        </ReLineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
