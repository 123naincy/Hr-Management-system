import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";

import PrivateRoute from "./routes/PrivateRoute";

import EmployeeRoutes from "./routes/EmployeeRoutes";
import ManagerRoutes from "./routes/ManagerRoutes";
import HrRoutes from "./routes/HrRoutes";
import AdminRoutes from "./routes/AdminRoutes";
import SuperAdminRoutes from "./routes/SuperAdminRoutes";

import { useAuthStore } from "./store/auth.store";
import { getDefaultRouteByRole } from "./config/roleRedirect";

function App() {
  const auth = useAuthStore();

  // 🔐 HARD SAFETY — NEVER RENDER NULL
  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  if (!auth.bootstrapped) {
    return <div />; // or loader
  }

  const { token, user } = auth;

  return (
    <Routes>
      <Route
        path="/login"
        element={
          token && user
            ? <Navigate to={getDefaultRouteByRole(user.role)} replace />
            : <LoginPage />
        }
      />

      <Route
        path="/employee/*"
        element={<PrivateRoute><EmployeeRoutes /></PrivateRoute>}
      />

      <Route
        path="/manager/*"
        element={<PrivateRoute><ManagerRoutes /></PrivateRoute>}
      />

      <Route
        path="/hr/*"
        element={<PrivateRoute><HrRoutes /></PrivateRoute>}
      />

      <Route
        path="/admin/*"
        element={<PrivateRoute><AdminRoutes /></PrivateRoute>}
      />

      <Route
        path="/super-admin/*"
        element={<PrivateRoute><SuperAdminRoutes /></PrivateRoute>}
      />

      <Route
        path="/"
        element={
          token && user
            ? <Navigate to={getDefaultRouteByRole(user.role)} replace />
            : <Navigate to="/login" replace />
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
