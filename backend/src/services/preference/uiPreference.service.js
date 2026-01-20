const UserPreference = require("../../models/userPreference.model");

exports.updateTheme = async (userId, theme) => {
  return UserPreference.findOneAndUpdate(
    { user: userId },
    { theme },
    { upsert: true, new: true }
  );
};

exports.getPreference = async (userId) => {
  return UserPreference.findOne({ user: userId });
};
