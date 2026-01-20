import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";

import EmployeeDashboard from "../dashboards/employee/EmployeeDashboard";
import AttendancePage from "../pages/attendance/AttendancePage";
import LeavePage from "../pages/leave/LeavePage";
import PayrollPage from "../pages/payroll/PayrollPage";

export default function EmployeeRoutes() {
  return (
    <DashboardLayout>
      <Routes>
        <Route index element={<EmployeeDashboard />} />

        <Route path="attendance" element={<AttendancePage />} />
        <Route path="leave" element={<LeavePage />} />
        <Route path="payroll" element={<PayrollPage />} />

        <Route path="*" element={<Navigate to="" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
