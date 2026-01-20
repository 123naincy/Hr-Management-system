const Leave = require("../../models/leave.model");

exports.applyLeave = async (payload) => {
  return Leave.create(payload);
};

exports.getLeavesByUser = async (userId) => {
  return Leave.find({ user: userId });
};
