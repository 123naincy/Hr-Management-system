import { useEffect, useState } from "react";
import { getPayroll } from "../../services/payroll.service";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

import SalarySlipViewer from "./SalarySlipViewer";
import PayrollHistoryTable from "./PayrollHistoryTable";
import TaxBreakdownSection from "./TaxBreakdownSection";

export default function PayrollPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPayroll()
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!data) return <EmptyState />;

  return (
    <div className="page-container">
      <h1>Payroll</h1>

      <SalarySlipViewer slip={data.currentSlip} />
      <TaxBreakdownSection tax={data.taxBreakdown} />
      <PayrollHistoryTable history={data.history} />
    </div>
  );
}
