import Card from "../../components/common/Card";
import EmptyState from "../../components/common/EmptyState";

export default function TaxBreakdownSection({ tax }) {
  if (!tax)
    return <Card title="Tax Breakdown"><EmptyState /></Card>;

  return (
    <Card title="Tax Breakdown">
      <p>Tax Deducted: ₹{tax.deducted}</p>
      <p>Tax Regime: {tax.regime}</p>
    </Card>
  );
}
