const ROLES = require("../constants/roles.constants");

module.exports = {
  DASHBOARD_ACCESS: {
    [ROLES.EMPLOYEE]: ["self"],
    [ROLES.MANAGER]: ["team"],
    [ROLES.HR]: ["org"],
    [ROLES.ADMIN]: ["system"],
    [ROLES.SUPER_ADMIN]: ["all"]
  }
};
