const env = require("./env.config");

module.exports = {
  JWT_SECRET: process.env.JWT_SECRET || "super-secret-key",
  JWT_EXPIRES_IN: "1d"
};

