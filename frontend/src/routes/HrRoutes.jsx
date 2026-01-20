import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";

import HrDashboard from "../dashboards/hr/HrDashboard";
import AttendancePage from "../pages/attendance/AttendancePage";
import LeavePage from "../pages/leave/LeavePage";
import UserListPage from "../pages/userManagement/UserListPage";

export default function HrRoutes() {
  return (
    <DashboardLayout>
      <Routes>
        <Route index element={<HrDashboard />} />

        <Route path="attendance" element={<AttendancePage />} />
        <Route path="leave" element={<LeavePage />} />
        <Route path="users" element={<UserListPage />} />

        <Route path="*" element={<Navigate to="" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
