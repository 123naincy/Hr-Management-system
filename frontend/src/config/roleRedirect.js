export const roleRedirectMap = {
  EMPLOYEE: "/employee",
  MANAGER: "/manager",
  HR: "/hr",
  ADMIN: "/admin",
  SUPER_ADMIN: "/super-admin"
};

export const getDefaultRouteByRole = (role) => {
  return roleRedirectMap[role] || "/login";
};
