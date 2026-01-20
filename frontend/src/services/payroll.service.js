import apiClient from "./apiClient";

export const getPayroll = () =>
  apiClient.get("/payroll/me");

export const getPayrollHistory = () =>
  apiClient.get("/payroll/history");
