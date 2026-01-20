exports.dashboardAccessValidation = (req, res, next) => {
  if (!req.user || !req.user.role) {
    return res.status(403).json({ message: "Dashboard access denied" });
  }
  next();
};
