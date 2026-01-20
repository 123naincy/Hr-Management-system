/**
 * REALISTIC LEAVE SEEDER
 * ---------------------
 * • 3–10 leaves per employee
 * • Multiple leave types
 * • APPROVED / PENDING / REJECTED mix
 * • Date range based leaves
 * • Graph & analytics friendly
 */

require("dotenv").config();
const mongoose = require("mongoose");

const User = require("../src/models/user.model");
const Leave = require("../src/models/leave.model");

const LEAVE_TYPES = ["SICK", "CASUAL", "PAID"];
const LEAVE_STATUS_DISTRIBUTION = [
  { status: "APPROVED", weight: 0.7 },
  { status: "PENDING", weight: 0.2 },
  { status: "REJECTED", weight: 0.1 }
];

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomBetween = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pickStatus = () => {
  const r = Math.random();
  let sum = 0;
  for (const s of LEAVE_STATUS_DISTRIBUTION) {
    sum += s.weight;
    if (r <= sum) return s.status;
  }
  return "APPROVED";
};

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected (Leaves)");

    // CLEAN OLD LEAVES
    await Leave.deleteMany({});
    console.log("🧹 Old leaves cleared");

    const users = await User.find({ role: "EMPLOYEE" }).select("_id");

    if (!users.length) {
      throw new Error("No employees found. Seed users first.");
    }

    const leaves = [];

    for (const user of users) {
      const leaveCount = randomBetween(3, 10);

      for (let i = 0; i < leaveCount; i++) {
        const startOffset = randomBetween(5, 110);
        const duration = randomBetween(1, 4);

        const startDate = new Date();
        startDate.setDate(startDate.getDate() - startOffset);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + duration);

        leaves.push({
          user: user._id,
          type: randomItem(LEAVE_TYPES),
          status: pickStatus(),
          startDate,
          endDate,
          reason: "Personal reason"
        });
      }
    }

    await Leave.insertMany(leaves);

    console.log(`✅ Leaves seeded: ${leaves.length} records`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Leave seeding failed:", err);
    process.exit(1);
  }
})();
