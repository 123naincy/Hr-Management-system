import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function AttendanceHistoryTable({ records }) {
  if (!records?.length)
    return <Card title="Attendance History"><EmptyState /></Card>;

  return (
    <Card title="Attendance History">
      <table className="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
            <th>Hours</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr key={i}>
              <td>{r.date}</td>
              <td>{r.status}</td>
              <td>{r.hours}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
