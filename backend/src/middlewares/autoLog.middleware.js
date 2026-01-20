const ActivityLog = require("../models/activityLog.model");

const autoLog = (action) => {
  return async (req, res, next) => {
    res.on("finish", async () => {
      if (res.statusCode < 400 && req.user) {
        await ActivityLog.create({
          actor: req.user.id,
          action,
          role: req.user.role,
          target: req.originalUrl,
          ipAddress: req.ip,
          userAgent: req.headers["user-agent"]
        });
      }
    });

    next();
  };
};

module.exports = { autoLog };
