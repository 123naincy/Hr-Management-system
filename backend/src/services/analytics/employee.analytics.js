const Attendance = require("../../models/attendance.model");
const Leave = require("../../models/leave.model");
const ActivityLog = require("../../models/activityLog.model");

exports.getEmployeeDashboard = async (userId) => {

  // Attendance trend (last 30 records)
  const attendanceTrend = await Attendance.aggregate([
    { $match: { user: userId } },
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$date" }
        },
        status: { $first: "$status" }
      }
    },
    { $sort: { _id: 1 } },
    { $limit: 30 }
  ]);

  // Leave usage
  const leaveAgg = await Leave.aggregate([
    { $match: { user: userId } },
    {
      $group: {
        _id: "$type",
        count: { $sum: 1 }
      }
    }
  ]);

  const leaveUsage = {};
  leaveAgg.forEach(l => {
    leaveUsage[l._id] = l.count;
  });

  // Working hours (monthly)
  const workingHours = await Attendance.aggregate([
    { $match: { user: userId, workingHours: { $exists: true } } },
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m", date: "$date" }
        },
        hours: { $sum: "$workingHours" }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  // Login activity
  const loginActivity = await ActivityLog.find({
    actor: userId,
    action: "LOGIN"
  })
    .sort({ createdAt: -1 })
    .limit(10);

  // Stats cards
  const totalWorkingDays = await Attendance.countDocuments({ user: userId });
  const presentDays = await Attendance.countDocuments({ user: userId, status: "PRESENT" });
  const absentDays = await Attendance.countDocuments({ user: userId, status: "ABSENT" });
  const leaveDays = await Attendance.countDocuments({ user: userId, status: "LEAVE" });

  // Recent activity logs
  const recentLogs = await ActivityLog.find({ actor: userId })
    .sort({ createdAt: -1 })
    .limit(10);

  return {
    attendanceTrend,
    leaveUsage,
    workingHours,
    loginActivity,
    stats: {
      totalWorkingDays,
      presentDays,
      absentDays,
      leaveDays
    },
    recentLogs
  };
};
