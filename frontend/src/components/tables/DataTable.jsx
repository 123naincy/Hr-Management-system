// ===== DataTable.jsx =====
export function DataTable({ columns, data }) {
  if (!data?.length) return (
    <div className="empty-state">
      <div className="empty-icon">📋</div>
      <p>No data available</p>
    </div>
  );

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map((c) => (
                <td key={c.key}>{row[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
