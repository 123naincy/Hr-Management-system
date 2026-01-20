const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const User = require("../../models/user.model");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../../config/jwt.config");

exports.login = async (email, password) => {
  const user = await User.findOne({ email })
    .select("+password")
    .lean();

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

  return {
    token,
    user: {
      id: user._id,
      email: user.email,
      role: user.role
    }
  };
};
