import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";
import EmployeeRoutes from "./EmployeeRoutes";
import ManagerRoutes from "./ManagerRoutes";
import HrRoutes from "./HrRoutes";
import AdminRoutes from "./AdminRoutes";
import SuperAdminRoutes from "./SuperAdminRoutes";
import PrivateRoute from "./PrivateRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* DEFAULT ENTRY */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* AUTH */}
      <Route path="/login" element={<LoginPage />} />

      {/* PROTECTED ROUTES */}
      <Route
        path="/employee/*"
        element={
          <PrivateRoute allowedRoles={["EMPLOYEE"]}>
            <EmployeeRoutes />
          </PrivateRoute>
        }
      />

      <Route
        path="/manager/*"
        element={
          <PrivateRoute allowedRoles={["MANAGER"]}>
            <ManagerRoutes />
          </PrivateRoute>
        }
      />

      <Route
        path="/hr/*"
        element={
          <PrivateRoute allowedRoles={["HR"]}>
            <HrRoutes />
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/*"
        element={
          <PrivateRoute allowedRoles={["ADMIN"]}>
            <AdminRoutes />
          </PrivateRoute>
        }
      />

      <Route
        path="/super-admin/*"
        element={
          <PrivateRoute allowedRoles={["SUPER_ADMIN"]}>
            <SuperAdminRoutes />
          </PrivateRoute>
        }
      />

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
