import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function CompleteAuditLogsTable({ logs }) {
  if (!logs?.length)
    return (
      <Card title="Complete Audit Logs">
        <EmptyState message="No audit logs found" />
      </Card>
    );

  const getRoleBadgeColor = (role) => {
    const roleLower = role.toLowerCase();
    if (roleLower.includes('super')) return '#8b5cf6';
    if (roleLower.includes('admin')) return '#ef4444';
    if (roleLower.includes('hr')) return '#f59e0b';
    if (roleLower.includes('manager')) return '#3b82f6';
    if (roleLower.includes('employee')) return '#10b981';
    return '#64748b';
  };

  const getActionBadgeColor = (action) => {
    const actionLower = action.toLowerCase();
    if (actionLower.includes('create') || actionLower.includes('add')) return '#10b981';
    if (actionLower.includes('update') || actionLower.includes('edit')) return '#3b82f6';
    if (actionLower.includes('delete') || actionLower.includes('remove')) return '#ef4444';
    if (actionLower.includes('login') || actionLower.includes('access')) return '#8b5cf6';
    return '#64748b';
  };

  return (
    <Card title="Complete Audit Logs">
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Actor</th>
              <th>Role</th>
              <th>Action</th>
              <th>Target</th>
              <th>Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l, i) => (
              <tr key={i}>
                <td>
                  <div className="user-cell">
                    <div className="user-avatar superadmin">{l.actor?.charAt(0) || 'S'}</div>
                    <span>{l.actor}</span>
                  </div>
                </td>
                <td>
                  <span 
                    className="role-badge"
                    style={{ 
                      background: `${getRoleBadgeColor(l.role)}15`,
                      color: getRoleBadgeColor(l.role)
                    }}
                  >
                    {l.role}
                  </span>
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