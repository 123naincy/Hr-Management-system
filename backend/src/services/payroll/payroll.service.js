const Payroll = require("../../models/payroll.model");

exports.getPayrollByUser = async (userId) => {
  return Payroll.find({ user: userId });
};
