const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema(
  {
    actor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    action: { type: String },
    target: String,
    role: String,
    ipAddress: String,
    userAgent: String
  },
  { timestamps: true }
);

// ❌ prevent updates & deletes
activityLogSchema.pre(["updateOne", "deleteOne"], function () {
  throw new Error("Activity logs are immutable");
});

module.exports = mongoose.model("ActivityLog", activityLogSchema);
