import apiClient from "./apiClient";

export const login = (payload) =>
  apiClient.post("/auth/login", payload);

export const forgotPassword = (payload) =>
  apiClient.post("/auth/forgot-password", payload);

export const resetPassword = (payload) =>
  apiClient.post("/auth/reset-password", payload);

export const logout = () =>
  apiClient.post("/auth/logout");

export const getMyProfile = () =>
  apiClient.get("/auth/me");
