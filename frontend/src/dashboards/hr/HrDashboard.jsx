import { useEffect, useState } from "react";
import { getDashboard } from "../../services/dashboard.service";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

import HrStatsCards from "./HrStatsCards";
import OrgAttendanceTrendChart from "./OrgAttendanceTrendChart";
import LeaveDistributionPieChart from "./LeaveDistributionPieChart";
import MonthlyAbsenteeismChart from "./MonthlyAbsenteeismChart";
import DepartmentHeadcountChart from "./DepartmentHeadcountChart";
import EmployeeLifecycleLogsTable from "./EmployeeLifecycleLogsTable";

export default function HrDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await getDashboard();
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return (
    <div className="full-page-loader">
      <Loader />
    </div>
  );
  
  if (!data) return (
    <div className="dashboard-container">
      <EmptyState message="No dashboard data available" />
    </div>
  );

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>HR Dashboard</h1>
        <p className="dashboard-subtitle">Organization-wide employee management</p>
      </div>

      <HrStatsCards stats={data.stats} />

      <div className="dashboard-grid">
        <OrgAttendanceTrendChart data={data.orgAttendanceTrend} />
        <LeaveDistributionPieChart data={data.leaveDistribution} />
        <MonthlyAbsenteeismChart data={data.monthlyAbsenteeism} />
        <DepartmentHeadcountChart data={data.departmentHeadcount} />
      </div>

      <EmployeeLifecycleLogsTable logs={data.lifecycleLogs} />
    </div>
  );
}