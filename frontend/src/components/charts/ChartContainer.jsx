// ===== ChartContainer.jsx =====
export function ChartContainer({ title, children }) {
  return (
    <div className="card chart-card">
      <div className="chart-header">
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="chart-body">{children}</div>
    </div>
  );
}