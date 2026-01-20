exports.markAttendanceValidation = (req, res, next) => {
  const { date, status } = req.body;

  if (!date || !status) {
    return res.status(400).json({ message: "Date and status are required" });
  }

  next();
};
