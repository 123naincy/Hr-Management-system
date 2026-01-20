import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function EmployeeActivityLogsTable({ logs }) {
  if (!logs?.length)
    return (
      <Card title="Recent Activity">
        <EmptyState message="No activity logs found" />
      </Card>
    );

  return (
    <Card title="Recent Activity">
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Action</th>
              <th>Date & Time</th>
              <th>IP Address</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l, i) => (
              <tr key={i}>
                <td>
                  <span className="action-badge">{l.action}</span>
                </td>
                <td>{l.date}</td>
                <td>
                  <span className="ip-address">{l.ip}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}