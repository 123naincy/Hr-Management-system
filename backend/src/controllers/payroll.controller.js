const {
  getPayrollByUser
} = require("../services/payroll/payroll.service");

exports.myPayroll = async (req, res, next) => {
  try {
    const payroll = await getPayrollByUser(req.user.id);
    res.json(payroll);
  } catch (err) {
    next(err);
  }
};
