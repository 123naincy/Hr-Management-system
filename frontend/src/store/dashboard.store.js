import { createContext, useContext, useState } from "react";

const DashboardContext = createContext(null);

export const DashboardStoreProvider = ({ children }) => {
  const [dashboardData, setDashboardData] = useState(null);

  return (
    <DashboardContext.Provider value={{ dashboardData, setDashboardData }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardStore = () => useContext(DashboardContext);
