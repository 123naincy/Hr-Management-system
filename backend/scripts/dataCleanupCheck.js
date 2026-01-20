/**
 * Data Integrity Check Script
 * Does NOT delete anything
 * Only logs warnings
 */

require("dotenv").config();
const mongoose = require("mongoose");

const User = require("../src/models/user.model");
const Attendance = require("../src/models/attendance.model");
const Leave = require("../src/models/leave.model");
const Payroll = require("../src/models/payroll.model");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected (cleanup check)");

    const activeUsers = await User.find({ isActive: true }).select("_id");

    const userIds = activeUsers.map(u => u._id.toString());

    const orphanAttendance = await Attendance.find({
      user: { $nin: userIds }
    });

    const orphanLeaves = await Leave.find({
      user: { $nin: userIds }
    });

    const orphanPayroll = await Payroll.find({
      user: { $nin: userIds }
    });

    console.log("🧹 DATA CHECK REPORT");
    console.log("----------------------");
    console.log("Active Users:", activeUsers.length);
    console.log("Orphan Attendance Records:", orphanAttendance.length);
    console.log("Orphan Leave Records:", orphanLeaves.length);
    console.log("Orphan Payroll Records:", orphanPayroll.length);

    if (
      orphanAttendance.length ||
      orphanLeaves.length ||
      orphanPayroll.length
    ) {
      console.warn("⚠️ Orphan data detected. Review before cleanup.");
    } else {
      console.log("✅ No orphan data found");
    }

    process.exit(0);
  } catch (err) {
    console.error("❌ Cleanup check failed:", err);
    process.exit(1);
  }
})();
