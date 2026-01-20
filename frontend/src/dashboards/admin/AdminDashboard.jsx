import { useEffect, useState } from "react";
import { getDashboard } from "../../services/dashboard.service";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

import AdminStatsCards from "./AdminStatsCards";
import UserGrowthLineChart from "./UserGrowthLineChart";
import RoleDistributionPieChart from "./RoleDistributionPieChart";
import AccountStatusBarChart from "./AccountStatusBarChart";
import SystemActionFrequencyChart from "./SystemActionFrequencyChart";
import UserManagementLogsTable from "./UserManagementLogsTable";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await getDashboard();
        setData(res.data);
      } catch (err) {
        console.error(err);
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
  
  if (error) return (
    <div className="dashboard-container">
      <EmptyState message="Failed to load dashboard data" />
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
        <h1>Admin Dashboard</h1>
        <p className="dashboard-subtitle">System administration and user management</p>
      </div>

      <AdminStatsCards stats={data.stats} />

      <div className="dashboard-grid">
        <UserGrowthLineChart data={data.userGrowth} />
        <RoleDistributionPieChart data={data.roleDistribution} />
        <AccountStatusBarChart data={data.accountStatus} />
        <SystemActionFrequencyChart data={data.systemActions} />
      </div>

      <UserManagementLogsTable logs={data.managementLogs} />
    </div>
  );
}