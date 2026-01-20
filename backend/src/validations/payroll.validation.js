exports.payrollQueryValidation = (req, res, next) => {
  if (!req.user) {
    return res.status(400).json({ message: "Invalid payroll request" });
  }
  next();
};
