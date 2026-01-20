export default function PersonalStatsCards({ stats }) {
  if (!Array.isArray(stats) || stats.length === 0) return null;

  // Icon mapping for common stat labels
  const getStatIcon = (label) => {
    const labelLower = label.toLowerCase();
    if (labelLower.includes('attendance') || labelLower.includes('present')) return '📊';
    if (labelLower.includes('leave') || labelLower.includes('absent')) return '🏖️';
    if (labelLower.includes('hours') || labelLower.includes('time')) return '⏰';
    if (labelLower.includes('task') || labelLower.includes('project')) return '✅';
    if (labelLower.includes('performance') || labelLower.includes('rating')) return '⭐';
    return '📈';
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
            {getStatIcon(s.label)}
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