import { useEffect, useState } from "react";
import { getDashboard } from "../../services/dashboard.service";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

import AttendanceTrendChart from "./AttendanceTrendChart";
import LeaveUsagePieChart from "./LeaveUsagePieChart";
import WorkingHoursBarChart from "./WorkingHoursBarChart";
import LoginActivityTimeline from "./LoginActivityTimeline";
import PersonalStatsCards from "./PersonalStatsCards";
import EmployeeActivityLogsTable from "./EmployeeActivityLogsTable";

export default function EmployeeDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await getDashboard();
        setData(res.data);
      } catch (err) {
        console.warn("Backend not available yet");
        setError(true);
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

  const statsArray = data.stats
    ? Object.entries(data.stats).map(([label, value]) => ({
        label,
        value
      }))
    : [];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Employee Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back! Here's your performance overview</p>
      </div>

      <PersonalStatsCards stats={statsArray} />

      <div className="dashboard-grid">
        <AttendanceTrendChart data={data.attendanceTrend} />
        <LeaveUsagePieChart data={data.leaveUsage} />
        <WorkingHoursBarChart data={data.workingHours} />
        <LoginActivityTimeline data={data.loginTimeline} />
      </div>

      <EmployeeActivityLogsTable logs={data.activityLogs} />
    </div>
  );
}