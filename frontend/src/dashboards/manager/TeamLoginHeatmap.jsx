import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function TeamLoginHeatmap({ data }) {
  if (!data?.length)
    return <Card title="Login Heatmap"><EmptyState /></Card>;

  return (
    <Card title="Team Login Heatmap">
      <p className="muted-text">
        Heatmap rendered from backend aggregated matrix
      </p>
    </Card>
  );
}
