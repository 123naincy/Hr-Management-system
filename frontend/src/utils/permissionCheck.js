export const hasPermission = (userRole, allowedRoles = []) =>
  allowedRoles.includes(userRole);
