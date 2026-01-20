exports.userIdParamValidation = (req, res, next) => {
  if (!req.params.id) {
    return res.status(400).json({ message: "User ID is required" });
  }
  next();
};
