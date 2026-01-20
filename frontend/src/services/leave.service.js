import apiClient from "./apiClient";

export const getMyLeaves = () =>
  apiClient.get("/leaves/me");

export const applyLeave = (payload) =>
  apiClient.post("/leaves/apply", payload);

export const getPendingApprovals = () =>
  apiClient.get("/leaves/pending-approvals");

export const approveLeave = (leaveId) =>
  apiClient.post(`/leaves/${leaveId}/approve`);

export const rejectLeave = (leaveId) =>
  apiClient.post(`/leaves/${leaveId}/reject`);
