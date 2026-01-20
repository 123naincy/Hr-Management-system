import apiClient from "./apiClient";

export const getMyAttendance = () =>
  apiClient.get("/attendance/me");

export const markAttendance = () =>
  apiClient.post("/attendance/mark");

export const requestAttendanceCorrection = (payload) =>
  apiClient.post("/attendance/correction-request", payload);
