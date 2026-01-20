const User = require("../../models/user.model");
const Attendance = require("../../models/attendance.model");
const Leave = require("../../models/leave.model");
const Department = require("../../models/department.model");
const ActivityLog = require("../../models/activityLog.model");

exports.getHrDashboard = async () => {

  // 1️⃣ Organization attendance trend (last 30 days)
  const orgAttendanceTrend = await Attendance.aggregate([
    {
      $group: {
        _id: {
          date: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          status: "$status"
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { "_id.date": 1 } },
    { $limit: 30 }
  ]);

  // 2️⃣ Leave distribution (type-wise)
  const leaveAgg = await Leave.aggregate([
    {
      $group: {
        _id: "$type",
        count: { $sum: 1 }
      }
    }
  ]);

  const leaveDistribution = {};
  leaveAgg.forEach(l => {
    leaveDistribution[l._id] = l.count;
  });

  // 3️⃣ Monthly absenteeism (ABSENT only)
  const monthlyAbsenteeism = await Attendance.aggregate([
    { $match: { status: "ABSENT" } },
    {
      $group: {
        _id: {
          month: { $dateToString: { format: "%Y-%m", date: "$date" } }
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { "_id.month": 1 } }
  ]);

  // 4️⃣ Department-wise headcount
  const departmentHeadcount = await User.aggregate([
    { $match: { role: "EMPLOYEE" } },
    {
      $lookup: {
        from: "departments",
        localField: "department",
        foreignField: "_id",
        as: "department"
      }
    },
    { $unwind: "$department" },
    {
      $group: {
        _id: "$department.name",
        count: { $sum: 1 }
      }
    }
  ]);

  // 5️⃣ Stats cards
  const totalEmployees = await User.countDocuments({ role: "EMPLOYEE" });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayAttendance = await Attendance.aggregate([
    { $match: { date: today } },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 }
      }
    }
  ]);

  let presentToday = 0;
  let onLeaveToday = 0;

  todayAttendance.forEach(a => {
    if (a._id === "PRESENT") presentToday = a.count;
    if (a._id === "LEAVE") onLeaveToday = a.count;
  });

  // 6️⃣ Recent HR-relevant activity logs
  const recentLogs = await ActivityLog.find({
    role: { $in: ["EMPLOYEE", "MANAGER", "HR"] }
  })
    .sort({ createdAt: -1 })
    .limit(15);

  return {
    orgAttendanceTrend,
    leaveDistribution,
    monthlyAbsenteeism,
    departmentHeadcount,
    stats: {
      totalEmployees,
      presentToday,
      onLeaveToday
    },
    recentLogs
  };
};
