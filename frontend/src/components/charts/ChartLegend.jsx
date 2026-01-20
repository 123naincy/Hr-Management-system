// ===== ChartLegend.jsx =====
export function ChartLegend({ items = [] }) {
  if (!items.length) return null;

  return (
    <div className="chart-legend">
      {items.map((i) => (
        <div key={i.label} className="legend-item">
          <span
            className="legend-color"
            style={{ background: i.color }}
          />
          <span className="legend-label">{i.label}</span>
        </div>
      ))}
    </div>
  );
}