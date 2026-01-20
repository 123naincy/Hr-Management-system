const User = require("../../models/user.model");
const ActivityLog = require("../../models/activityLog.model");

exports.getAdminDashboard = async () => {

  // 1️⃣ User growth over time (monthly)
  const userGrowth = await User.aggregate([
    {
      $group: {
        _id: {
          month: {
            $dateToString: { format: "%Y-%m", date: "$createdAt" }
          }
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { "_id.month": 1 } }
  ]);

  // 2️⃣ Role distribution
  const roleAgg = await User.aggregate([
    {
      $group: {
        _id: "$role",
        count: { $sum: 1 }
      }
    }
  ]);

  const roleDistribution = {};
  roleAgg.forEach(r => {
    roleDistribution[r._id] = r.count;
  });

  // 3️⃣ Account status (active / disabled)
  const accountStatus = await User.aggregate([
    {
      $group: {
        _id: "$isActive",
        count: { $sum: 1 }
      }
    }
  ]);

  const accountStatusFormatted = accountStatus.map(a => ({
    status: a._id ? "ACTIVE" : "DISABLED",
    count: a.count
  }));

  // 4️⃣ System action frequency (from activity logs)
  const systemActionFrequency = await ActivityLog.aggregate([
    {
      $group: {
        _id: "$action",
        count: { $sum: 1 }
      }
    },
    { $sort: { count: -1 } }
  ]);

  // 5️⃣ Stats cards
  const totalUsers = await User.countDocuments();

  const activeUsers = await User.countDocuments({ isActive: true });
  const disabledUsers = await User.countDocuments({ isActive: false });

  // 6️⃣ Recent admin + system logs
  const recentLogs = await ActivityLog.find({
    role: { $in: ["ADMIN", "SUPER_ADMIN"] }
  })
    .sort({ createdAt: -1 })
    .limit(15);

  return {
    userGrowth,
    roleDistribution,
    accountStatus: accountStatusFormatted,
    systemActionFrequency,
    stats: {
      totalUsers,
      activeUsers,
      disabledUsers
    },
    recentLogs
  };
};
