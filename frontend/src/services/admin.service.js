import apiClient from "./apiClient";

export const getUsers = () =>
  apiClient.get("/admin/users");

export const createUser = (payload) =>
  apiClient.post("/admin/users", payload);

export const updateUser = (userId, payload) =>
  apiClient.put(`/admin/users/${userId}`, payload);

export const toggleUserStatus = (userId) =>
  apiClient.patch(`/admin/users/${userId}/status`);

export const assignRole = (userId, role) =>
  apiClient.patch(`/admin/users/${userId}/role`, { role });

export const resetUserPassword = (userId) =>
  apiClient.post(`/admin/users/${userId}/reset-password`);
