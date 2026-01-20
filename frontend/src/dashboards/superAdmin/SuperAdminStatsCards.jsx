export default function SuperAdminStatsCards({ stats }) {
  if (!stats?.length) return null;

  const getSuperAdminStatIcon = (label) => {
    const labelLower = label.toLowerCase();
    if (labelLower.includes('system') || labelLower.includes('total')) return '🖥️';
    if (labelLower.includes('security') || labelLower.includes('threat')) return '🔒';
    if (labelLower.includes('audit') || labelLower.includes('log')) return '📝';
    if (labelLower.includes('role') || labelLower.includes('permission')) return '🔐';
    if (labelLower.includes('activity') || labelLower.includes('action')) return '⚡';
    if (labelLower.includes('user') || labelLower.includes('account')) return '👥';
    return '📊';
  };

  const getStatColor = (index) => {
    const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];
    return colors[index % colors.length];
  };

  return (
    <div className="stats-grid">
      {stats.map((s, index) => (
        <div key={s.label} className="stat-card">
          <div className="stat-card-icon" style={{ 
            background: `${getStatColor(index)}15`,
            color: getStatColor(index)
          }}>
            {getSuperAdminStatIcon(s.label)}
          </div>
          <div className="stat-card-content">
            <p className="stat-card-label">{s.label}</p>
            <h3 className="stat-card-value">{s.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}