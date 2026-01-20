/**
 * Create DB Indexes
 * Safe to run multiple times
 */

require("dotenv").config();
const mongoose = require("mongoose");

const User = require("../src/models/user.model");
const Attendance = require("../src/models/attendance.model");
const Leave = require("../src/models/leave.model");
const Payroll = require("../src/models/payroll.model");
const ActivityLog = require("../src/models/activityLog.model");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected (indexes)");

    // USERS
    await User.collection.createIndex({ email: 1 }, { unique: true });
    await User.collection.createIndex({ role: 1 });
    await User.collection.createIndex({ isActive: 1 });

    // ATTENDANCE
    await Attendance.collection.createIndex({ user: 1, date: 1 }, { unique: true });
    await Attendance.collection.createIndex({ date: 1 });

    // LEAVES
    await Leave.collection.createIndex({ user: 1 });
    await Leave.collection.createIndex({ status: 1 });

    // PAYROLL
    await Payroll.collection.createIndex({ user: 1 });
    await Payroll.collection.createIndex({ month: 1, year: 1 });

    // ACTIVITY LOGS
    await ActivityLog.collection.createIndex({ actor: 1 });
    await ActivityLog.collection.createIndex({ createdAt: -1 });

    console.log("✅ All indexes created successfully");
    process.exit(0);
  } catch (err) {
    console.error("❌ Index creation failed:", err);
    process.exit(1);
  }
})();
