/**
 * REALISTIC ATTENDANCE SEEDER
 * --------------------------
 * • Covers last 120 days
 * • Weekends mostly absent
 * • 6–10 working hours variation
 * • Leave overlap supported
 * • Graph-friendly trends
 */

require("dotenv").config();
const mongoose = require("mongoose");

const User = require("../src/models/user.model");
const Attendance = require("../src/models/attendance.model");
const Leave = require("../src/models/leave.model");

const DAYS = 120;

// helpers
const randomBetween = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const isWeekend = (date) => {
  const day = date.getDay();
  return day === 0 || day === 6;
};

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected (Attendance)");

    // CLEAN OLD ATTENDANCE
    await Attendance.deleteMany({});
    console.log("🧹 Old attendance cleared");

    const users = await User.find({ role: "EMPLOYEE" }).select("_id");
    const leaves = await Leave.find({ status: "APPROVED" });

    if (!users.length) {
      throw new Error("No employees found. Seed users first.");
    }

    const leaveMap = {};
    leaves.forEach((l) => {
      const key = `${l.user}_${new Date(l.startDate).toDateString()}`;
      leaveMap[key] = true;
    });

    const attendanceRecords = [];

    for (const user of users) {
      for (let i = 0; i < DAYS; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);

        const leaveKey = `${user._id}_${date.toDateString()}`;

        let status = "PRESENT";
        let workingHours = randomBetween(6, 10);

        if (isWeekend(date)) {
          status = Math.random() < 0.9 ? "ABSENT" : "PRESENT";
          workingHours = status === "PRESENT" ? randomBetween(4, 6) : 0;
        }

        if (leaveMap[leaveKey]) {
          status = "LEAVE";
          workingHours = 0;
        }

        if (Math.random() < 0.05) {
          status = "ABSENT";
          workingHours = 0;
        }

        attendanceRecords.push({
          user: user._id,
          date,
          status,
          workingHours
        });
      }
    }

    await Attendance.insertMany(attendanceRecords);

    console.log(
      `✅ Attendance seeded: ${attendanceRecords.length} records`
    );

    process.exit(0);
  } catch (err) {
    console.error("❌ Attendance seeding failed:", err);
    process.exit(1);
  }
})();
