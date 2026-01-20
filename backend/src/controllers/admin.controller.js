exports.getAdminStats = async (req, res, next) => {
  try {
    res.json({
      message: "Admin stats aggregation will be added in analytics phase"
    });
  } catch (err) {
    next(err);
  }
};
