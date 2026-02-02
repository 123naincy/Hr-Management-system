import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import { AppLayout } from "../components/layout/AppLayout";

export default function PrivateRoute({ children }) {
  const auth = useAuthStore();

  // auth context safety
  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  const { token } = auth;

  // not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <AppLayout>{children}</AppLayout>;
}
