const User = require("../../models/user.model");

exports.getAllUsers = async () => {
  return User.find().select("-passwordHash");
};

exports.getUserById = async (id) => {
  return User.findById(id).select("-passwordHash");
};
