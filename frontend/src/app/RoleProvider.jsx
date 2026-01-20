import { createContext, useContext, useMemo } from "react";
import { useAuthStore } from "../store/auth.store";

const RoleContext = createContext(null);

export const RoleProvider = ({ children }) => {
  const auth = useAuthStore();

  const role = useMemo(() => {
    return auth?.user?.role || null;
  }, [auth]);

  return (
    <RoleContext.Provider value={{ role }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRole must be used within RoleProvider");
  }
  return context;
};
