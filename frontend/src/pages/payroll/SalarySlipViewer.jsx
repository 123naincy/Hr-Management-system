import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function SalarySlipViewer({ slip }) {
  if (!slip)
    return <Card title="Salary Slip"><EmptyState /></Card>;

  return (
    <Card title="Current Salary Slip">
      <p>Month: {slip.month}</p>
      <p>Net Pay: ₹{slip.netPay}</p>
    </Card>
  );
}
