const User = require("../../models/user.model");
const Attendance = require("../../models/attendance.model");
const Leave = require("../../models/leave.model");
const ActivityLog = require("../../models/activityLog.model");

exports.getManagerDashboard = async (managerId) => {

  // 1️⃣ Find team members under this manager
  const teamMembers = await User.find({
    manager: managerId,
    role: "EMPLOYEE"
  }).select("_id");

  const teamIds = teamMembers.map(u => u._id);

  // Safety check
  if (teamIds.length === 0) {
    return {
      teamAttendanceComparison: [],
      teamAvailability: { PRESENT: 0, ABSENT: 0, LEAVE: 0 },
      leaveApprovalTrend: [],
      loginHeatmap: [],
      stats: { teamSize: 0, presentToday: 0, onLeaveToday: 0 },
      recentLogs: []
    };
  }

  // 2️⃣ Team attendance comparison (last 7 days)
  const teamAttendanceComparison = await Attendance.aggregate([
    { $match: { user: { $in: teamIds } } },
    {
      $group: {
        _id: {
          date: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          status: "$status"
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { "_id.date": 1 } }
  ]);

  // 3️⃣ Team availability (today)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const availabilityAgg = await Attendance.aggregate([
    {
      $match: {
        user: { $in: teamIds },
        date: today
      }
    },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 }
      }
    }
  ]);

  const teamAvailability = { PRESENT: 0, ABSENT: 0, LEAVE: 0 };
  availabilityAgg.forEach(a => {
    teamAvailability[a._id] = a.count;
  });

  // 4️⃣ Leave approval trend (monthly)
  const leaveApprovalTrend = await Leave.aggregate([
    { $match: { user: { $in: teamIds } } },
    {
      $group: {
        _id: {
          month: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
          status: "$status"
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { "_id.month": 1 } }
  ]);

  // 5️⃣ Team login heatmap (last 30 logs)
  const loginHeatmap = await ActivityLog.find({
    actor: { $in: teamIds },
    action: "LOGIN"
  })
    .sort({ createdAt: -1 })
    .limit(30)
    .select("actor createdAt");

  // 6️⃣ Stats cards
  const teamSize = teamIds.length;
  const presentToday = teamAvailability.PRESENT || 0;
  const onLeaveToday = teamAvailability.LEAVE || 0;

  // 7️⃣ Recent team activity logs
  const recentLogs = await ActivityLog.find({
    actor: { $in: teamIds }
  })
    .sort({ createdAt: -1 })
    .limit(10);

  return {
    teamAttendanceComparison,
    teamAvailability,
    leaveApprovalTrend,
    loginHeatmap,
    stats: {
      teamSize,
      presentToday,
      onLeaveToday
    },
    recentLogs
  };
};
