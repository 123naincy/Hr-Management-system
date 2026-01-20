import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function LeaveHistoryTable({ leaves }) {
  if (!leaves?.length)
    return <Card title="Leave History"><EmptyState /></Card>;

  return (
    <Card title="Leave History">
      <table className="data-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>From</th>
            <th>To</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((l) => (
            <tr key={l.id}>
              <td>{l.type}</td>
              <td>{l.from}</td>
              <td>{l.to}</td>
              <td>{l.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
