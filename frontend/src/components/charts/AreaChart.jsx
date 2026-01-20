import {
  AreaChart as ReAreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import ChartContainer from "./ChartContainer";
import EmptyState from "../common/EmptyState";

export default function AreaChart({
  title,
  data,
  xKey,
  yKey,
}) {
  if (!data?.length)
    return <ChartContainer title={title}><EmptyState /></ChartContainer>;

  return (
    <ChartContainer title={title}>
      <ResponsiveContainer height={260}>
        <ReAreaChart data={data}>
          <XAxis dataKey={xKey} />
          <Tooltip />
          <Area dataKey={yKey} stroke="#4f46e5" fill="#c7d2fe" />
        </ReAreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
