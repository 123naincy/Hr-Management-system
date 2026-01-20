const ActivityLog = require("../../models/activityLog.model");

exports.logActivity = async (payload) => {
  return ActivityLog.create(payload);
};

