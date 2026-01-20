import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function UserManagementLogsTable({ logs }) {
  if (!logs?.length)
    return (
      <Card title="User Management Logs">
        <EmptyState message="No management logs found" />
      </Card>
    );

  const getActionBadgeColor = (action) => {
    const actionLower = action.toLowerCase();
    if (actionLower.includes('create') || actionLower.includes('add')) return '#10b981';
    if (actionLower.includes('update') || actionLower.includes('edit')) return '#3b82f6';
    if (actionLower.includes('delete') || actionLower.includes('remove')) return '#ef4444';
    if (actionLower.includes('suspend') || actionLower.includes('disable')) return '#f59e0b';
    if (actionLower.includes('activate') || actionLower.includes('enable')) return '#10b981';
    return '#64748b';
  };

  return (
    <Card title="User Management Logs">
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Administrator</th>
              <th>Action</th>
              <th>Target User</th>
              <th>Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l, i) => (
              <tr key={i}>
                <td>
                  <div className="user-cell">
                    <div className="user-avatar admin">{l.actor?.charAt(0) || 'A'}</div>
                    <span>{l.actor}</span>
                  </div>
                </td>
                <td>
                  <span 
                    className="action-badge"
                    style={{ 
                      background: `${getActionBadgeColor(l.action)}15`,
                      color: getActionBadgeColor(l.action)
                    }}
                  >
                    {l.action}
                  </span>
                </td>
                <td>{l.target}</td>
                <td>{l.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}