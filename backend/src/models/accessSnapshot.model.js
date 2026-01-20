const mongoose = require("mongoose");

const accessSnapshotSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    role: String,
    permissions: [String]
  },
  { timestamps: true }
);

module.exports = mongoose.model("AccessSnapshot", accessSnapshotSchema);
