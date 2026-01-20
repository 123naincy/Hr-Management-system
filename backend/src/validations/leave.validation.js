exports.applyLeaveValidation = (req, res, next) => {
  const { type, from, to } = req.body;

  if (!type || !from || !to) {
    return res.status(400).json({ message: "Leave type and dates required" });
  }

  next();
};
