import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function TeamActivityLogsTable({ logs }) {
  if (!logs?.length)
    return (
      <Card title="Team Activity">
        <EmptyState message="No team activity found" />
      </Card>
    );

  return (
    <Card title="Team Activity">
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Team Member</th>
              <th>Action</th>
              <th>Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l, i) => (
              <tr key={i}>
                <td>
                  <div className="user-cell">
                    <div className="user-avatar">{l.userName?.charAt(0) || 'U'}</div>
                    <span>{l.userName}</span>
                  </div>
                </td>
                <td>
                  <span className="action-badge">{l.action}</span>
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