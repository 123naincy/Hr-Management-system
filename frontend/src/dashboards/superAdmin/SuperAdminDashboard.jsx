import { useEffect, useState } from "react";
import { getDashboard } from "../../services/dashboard.service";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

import SuperAdminStatsCards from "./SuperAdminStatsCards";
import FullSystemActivityTimeline from "./FullSystemActivityTimeline";
import RolePermissionChangeGraph from "./RolePermissionChangeGraph";
import SecuritySensitiveActionsChart from "./SecuritySensitiveActionsChart";
import RoleWiseActivityComparisonChart from "./RoleWiseActivityComparisonChart";
import CompleteAuditLogsTable from "./CompleteAuditLogsTable";

export default function SuperAdminDashboard() {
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
        <h1>Super Admin Dashboard</h1>
        <p className="dashboard-subtitle">Complete system oversight and security management</p>
      </div>

      <SuperAdminStatsCards stats={data.stats} />

      <div className="dashboard-grid">
        <FullSystemActivityTimeline data={data.activityTimeline} />
        <RolePermissionChangeGraph data={data.permissionChanges} />
        <SecuritySensitiveActionsChart data={data.securityActions} />
        <RoleWiseActivityComparisonChart data={data.roleActivityComparison} />
      </div>

      <CompleteAuditLogsTable logs={data.auditLogs} />
    </div>
  );
}