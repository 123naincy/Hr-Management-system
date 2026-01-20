const employeeAnalytics = require("../services/analytics/employee.analytics");
const managerAnalytics = require("../services/analytics/manager.analytics");
const hrAnalytics = require("../services/analytics/hr.analytics");
const adminAnalytics = require("../services/analytics/admin.analytics");
const superAdminAnalytics = require("../services/analytics/superAdmin.analytics");

const getDashboard = async (req, res, next) => {
  try {
    const { role, id } = req.user;
    let data;

    switch (role) {
      case "EMPLOYEE":
        data = await employeeAnalytics.getEmployeeDashboard(id);
        break;

      case "MANAGER":
        data = await managerAnalytics.getManagerDashboard(id);
        break;

      case "HR":
        data = await hrAnalytics.getHrDashboard(id);
        break;

      case "ADMIN":
        data = await adminAnalytics.getAdminDashboard();
        break;

      case "SUPER_ADMIN":
        data = await superAdminAnalytics.getSuperAdminDashboard();
        break;

      default:
        return res.status(403).json({ message: "Invalid role" });
    }

    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getDashboard
};
