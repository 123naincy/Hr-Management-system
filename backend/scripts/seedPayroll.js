/**
 * REALISTIC PAYROLL SEEDER
 * -----------------------
 * • Monthly payroll for last 12 months
 * • Role + department based salary bands
 * • Deductions + net salary
 * • Graph-friendly time series
 */

require("dotenv").config();
const mongoose = require("mongoose");

const User = require("../src/models/user.model");
const Payroll = require("../src/models/payroll.model");
const Department = require("../src/models/department.model");

// Salary bands by role (monthly, INR)
const ROLE_BASE_SALARY = {
  EMPLOYEE: { min: 25000, max: 55000 },
  MANAGER: { min: 60000, max: 90000 },
  HR: { min: 50000, max: 80000 },
  ADMIN: { min: 70000, max: 110000 },
  SUPER_ADMIN: { min: 120000, max: 180000 }
};

// Dept multiplier (subtle variance)
const DEPT_MULTIPLIER = {
  Engineering: 1.15,
  Sales: 1.05,
  HR: 1.0,
  Finance: 1.1,
  Operations: 1.0,
  Support: 0.95
};

const randomBetween = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected (Payroll)");

    // CLEAN OLD PAYROLL
    await Payroll.deleteMany({});
    console.log("🧹 Old payroll cleared");

    const users = await User.find({})
      .populate("department", "name")
      .select("_id role department");

    if (!users.length) {
      throw new Error("No users found. Seed users first.");
    }

    const records = [];
    const today = new Date();

    // last 12 months
    for (let m = 0; m < 12; m++) {
      const payrollMonth = new Date(today.getFullYear(), today.getMonth() - m, 1);

      for (const user of users) {
        const band = ROLE_BASE_SALARY[user.role];
        if (!band) continue;

        const base = randomBetween(band.min, band.max);

        const deptName = user.department?.name;
        const multiplier = DEPT_MULTIPLIER[deptName] || 1.0;

        const grossSalary = Math.round(base * multiplier);

        const tax = Math.round(grossSalary * randomBetween(8, 15) / 100);
        const pf = Math.round(grossSalary * 0.12);
        const deductions = tax + pf;

        const netSalary = grossSalary - deductions;

        records.push({
          user: user._id,
          month: payrollMonth,
          grossSalary,
          deductions,
          netSalary,
          currency: "INR"
        });
      }
    }

    await Payroll.insertMany(records);

    console.log(`✅ Payroll seeded: ${records.length} records`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Payroll seeding failed:", err);
    process.exit(1);
  }
})();
