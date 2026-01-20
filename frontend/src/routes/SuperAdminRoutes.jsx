import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";

import SuperAdminDashboard from "../dashboards/superAdmin/SuperAdminDashboard";
import UserListPage from "../pages/userManagement/UserListPage";

export default function SuperAdminRoutes() {
  return (
    <DashboardLayout>
      <Routes>
        <Route index element={<SuperAdminDashboard />} />

        <Route path="users" element={<UserListPage />} />

        <Route path="*" element={<Navigate to="" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
