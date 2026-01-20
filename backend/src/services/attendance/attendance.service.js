const Attendance = require("../../models/attendance.model");

exports.markAttendance = async (payload) => {
  return Attendance.create(payload);
};

exports.getAttendanceByUser = async (userId) => {
  return Attendance.find({ user: userId });
};
