const AccessSnapshot = require("../models/accessSnapshot.model");

exports.getAuditLogs = async (req, res, next) => {
  try {
    const audits = await AccessSnapshot.find().sort({ createdAt: -1 });
    res.json(audits);
  } catch (err) {
    next(err);
  }
};
