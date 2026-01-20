const jwt = require("jsonwebtoken");
const jwtConfig = require("../config/jwt.config");

exports.verifyToken = (token) => {
  return jwt.verify(token, jwtConfig.secret);
};
