import { createContext, useContext, useState } from "react";

const UIContext = createContext(null);

export const UIStoreProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  return (
    <UIContext.Provider value={{ loading, error, setLoading, setError }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUIStore = () => useContext(UIContext);
