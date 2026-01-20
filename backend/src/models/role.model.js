const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({
  name: { type: String, unique: true },
  description: String
});

module.exports = mongoose.model("Role", roleSchema);
