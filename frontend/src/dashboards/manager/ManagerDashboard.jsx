import { useEffect, useState } from "react";
import { getDashboard } from "../../services/dashboard.service";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

import TeamStatsCards from "./TeamStatsCards";
import TeamAttendanceComparisonChart from "./TeamAttendanceComparisonChart";
import TeamAvailabilityDonutChart from "./TeamAvailabilityDonutChart";
import LeaveApprovalTrendChart from "./LeaveApprovalTrendChart";
import TeamLoginHeatmap from "./TeamLoginHeatmap";
import TeamActivityLogsTable from "./TeamActivityLogsTable";

export default function ManagerDashboard() {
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
        <h1>Manager Dashboard</h1>
        <p className="dashboard-subtitle">Monitor team performance and activities</p>
      </div>

      <TeamStatsCards stats={data.stats} />

      <div className="dashboard-grid">
        <TeamAttendanceComparisonChart data={data.attendanceComparison} />
        <TeamAvailabilityDonutChart data={data.teamAvailability} />
        <LeaveApprovalTrendChart data={data.leaveApprovalTrend} />
        <TeamLoginHeatmap data={data.loginHeatmap} />
      </div>

      <TeamActivityLogsTable logs={data.activityLogs} />
    </div>
  );
}