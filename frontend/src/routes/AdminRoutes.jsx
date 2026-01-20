import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";

import AdminDashboard from "../dashboards/admin/AdminDashboard";
import UserListPage from "../pages/userManagement/UserListPage";

export default function AdminRoutes() {
  return (
    <DashboardLayout>
      <Routes>
        <Route index element={<AdminDashboard />} />

        <Route path="users" element={<UserListPage />} />

        <Route path="*" element={<Navigate to="" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
