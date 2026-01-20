const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    type: { type: String },
    status: { type: String },
    from: Date,
    to: Date,
    reason: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Leave", leaveSchema);
