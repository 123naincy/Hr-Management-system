import apiClient from "./apiClient";

export const getPreference = () =>
  apiClient.get("/preferences");

export const updateTheme = (theme) =>
  apiClient.put("/preferences/theme", { theme });
