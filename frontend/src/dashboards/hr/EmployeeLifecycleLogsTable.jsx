import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function EmployeeLifecycleLogsTable({ logs }) {
  if (!logs?.length)
    return (
      <Card title="Employee Lifecycle Events">
        <EmptyState message="No lifecycle events found" />
      </Card>
    );

  const getEventBadgeColor = (event) => {
    const eventLower = event.toLowerCase();
    if (eventLower.includes('hired') || eventLower.includes('joined')) return '#10b981';
    if (eventLower.includes('promoted')) return '#3b82f6';
    if (eventLower.includes('resigned') || eventLower.includes('terminated')) return '#ef4444';
    if (eventLower.includes('transfer')) return '#f59e0b';
    return '#64748b';
  };

  return (
    <Card title="Employee Lifecycle Events">
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Event</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l, i) => (
              <tr key={i}>
                <td>
                  <div className="user-cell">
                    <div className="user-avatar">{l.employeeName?.charAt(0) || 'E'}</div>
                    <span>{l.employeeName}</span>
                  </div>
                </td>
                <td>
                  <span 
                    className="event-badge"
                    style={{ 
                      background: `${getEventBadgeColor(l.event)}15`,
                      color: getEventBadgeColor(l.event)
                    }}
                  >
                    {l.event}
                  </span>
                </td>
                <td>{l.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}