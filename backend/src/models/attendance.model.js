const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    date: { type: Date, required: true },
    status: { type: String, required: true },
    workingHours: Number
  },
  { timestamps: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);
