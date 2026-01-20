const AccessSnapshot = require("../../models/accessSnapshot.model");

exports.createSnapshot = async (payload) => {
  return AccessSnapshot.create(payload);
};
