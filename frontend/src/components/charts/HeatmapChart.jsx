import ChartContainer from "./ChartContainer";
import EmptyState from "../common/EmptyState";

export default function HeatmapChart({ title, matrix }) {
  if (!matrix?.length)
    return <ChartContainer title={title}><EmptyState /></ChartContainer>;

  return (
    <ChartContainer title={title}>
      <p className="muted-text">
        Heatmap rendered using backend aggregated matrix
      </p>
    </ChartContainer>
  );
}
