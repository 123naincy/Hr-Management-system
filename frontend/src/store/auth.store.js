import { createContext, useContext, useEffect, useState } from "react";
import apiClient from "../services/apiClient";

const AuthContext = createContext(null);

export const AuthProviderStore = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [bootstrapped, setBootstrapped] = useState(false);

  // 🔑 Load user from token
  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        setBootstrapped(true);
        return;
      }

      try {
        const res = await apiClient.get("/auth/me");
        setUser(res.data.user);
      } catch (err) {
        logout();
      } finally {
        setBootstrapped(true);
      }
    };

    loadUser();
  }, [token]);

  const login = (userData, jwt) => {
    setUser(userData);
    setToken(jwt);
    localStorage.setItem("token", jwt);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, logout, bootstrapped }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthStore = () => useContext(AuthContext);
