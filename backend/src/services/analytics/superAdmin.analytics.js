const ActivityLog = require("../../models/activityLog.model");
const AccessSnapshot = require("../../models/accessSnapshot.model");

exports.getSuperAdminDashboard = async () => {

  // 1️⃣ Full system activity timeline (last 50 actions)
  const systemActivityTimeline = await ActivityLog.find()
    .sort({ createdAt: -1 })
    .limit(50)
    .select("actor role action target createdAt ip device");

  // 2️⃣ Role & permission changes
  const rolePermissionChanges = await ActivityLog.find({
    action: { $in: ["ROLE_ASSIGNED", "ROLE_REVOKED", "PERMISSION_UPDATED"] }
  })
    .sort({ createdAt: -1 })
    .limit(30);

  // 3️⃣ Security-sensitive actions
  const securitySensitiveActions = await ActivityLog.aggregate([
    {
      $match: {
        action: {
          $in: [
            "LOGIN_FAILED",
            "PASSWORD_RESET",
            "ACCOUNT_DISABLED",
            "ACCOUNT_ENABLED"
          ]
        }
      }
    },
    {
      $group: {
        _id: "$action",
        count: { $sum: 1 }
      }
    }
  ]);

  // 4️⃣ Role-wise activity comparison
  const roleWiseActivityComparison = await ActivityLog.aggregate([
    {
      $group: {
        _id: "$role",
        count: { $sum: 1 }
      }
    }
  ]);

  // 5️⃣ Stats cards
  const totalLogs = await ActivityLog.countDocuments();

  const securityEventsAgg = await ActivityLog.countDocuments({
    action: {
      $in: [
        "LOGIN_FAILED",
        "PASSWORD_RESET",
        "ACCOUNT_DISABLED",
        "ACCOUNT_ENABLED"
      ]
    }
  });

  const permissionChanges = await ActivityLog.countDocuments({
    action: { $in: ["ROLE_ASSIGNED", "ROLE_REVOKED", "PERMISSION_UPDATED"] }
  });

  // 6️⃣ Immutable audit logs (Access Snapshots)
  const auditLogs = await AccessSnapshot.find()
    .sort({ createdAt: -1 })
    .limit(50);

  return {
    systemActivityTimeline,
    rolePermissionChanges,
    securitySensitiveActions,
    roleWiseActivityComparison,
    stats: {
      totalLogs,
      securityEvents: securityEventsAgg,
      permissionChanges
    },
    auditLogs
  };
};
