import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function PayrollHistoryTable({ history }) {
  if (!history?.length)
    return <Card title="Payroll History"><EmptyState /></Card>;

  return (
    <Card title="Payroll History">
      <table className="data-table">
        <thead>
          <tr>
            <th>Month</th>
            <th>Net Pay</th>
          </tr>
        </thead>
        <tbody>
          {history.map((p) => (
            <tr key={p.id}>
              <td>{p.month}</td>
              <td>₹{p.netPay}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
