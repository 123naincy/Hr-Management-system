const ActivityLog = require("../models/activityLog.model");

exports.getLogs = async (req, res, next) => {
  try {
    const logs = await ActivityLog.find().sort({ createdAt: -1 });
    res.json(logs);
  } catch (err) {
    next(err);
  }
};
