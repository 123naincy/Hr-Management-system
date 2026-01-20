/**
 * REALISTIC USER SEEDER
 * ---------------------
 * Total Users: 180
 * Roles:
 *  - EMPLOYEE: 150
 *  - MANAGER: 15
 *  - HR: 8
 *  - ADMIN: 5
 *  - SUPER_ADMIN: 2
 *
 * Password for ALL users: Demo@123
 */

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../src/models/user.model");
const Role = require("../src/models/role.model");
const Department = require("../src/models/department.model");
const Team = require("../src/models/team.model");

const PASSWORD = "Demo@123";

const FIRST_NAMES = [
  "Vikas", "Rohit", "Amit", "Neha", "Pooja", "Ankit", "Saurabh",
  "Priya", "Rahul", "Karan", "Sneha", "Deepak", "Nikhil", "Shubham",
  "Anjali", "Ritika", "Arjun", "Mohit", "Kunal", "Isha"
];

const LAST_NAMES = [
  "Sharma", "Verma", "Gupta", "Singh", "Mehta",
  "Agarwal", "Malhotra", "Jain", "Bansal", "Kapoor"
];

// utility
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // CLEAN OLD USERS (SAFE – logs untouched)
    await User.deleteMany({});
    console.log("🧹 Old users removed");

    const roles = await Role.find({});
    const departments = await Department.find({});
    const teams = await Team.find({});

    if (!roles.length || !departments.length || !teams.length) {
      throw new Error("Roles / Departments / Teams missing. Seed them first.");
    }

    const roleMap = {};
    roles.forEach((r) => (roleMap[r.name] = r.name));

    const passwordHash = await bcrypt.hash(PASSWORD, 10);

    const users = [];
    let employeeCounter = 1001;

    const createUser = (role) => {
      const firstName = randomItem(FIRST_NAMES);
      const lastName = randomItem(LAST_NAMES);
      const uniqueNo = Math.floor(Math.random() * 10000);

      const department = randomItem(departments);
      const team = randomItem(
        teams.filter((t) => t.department.toString() === department._id.toString())
      );

      return {
        employeeId: `EMP${employeeCounter++}`,
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${uniqueNo}@company.com`,
        passwordHash,
        role,
        department: department._id,
        team: team?._id,
        isActive: true
      };
    };

    // ROLE DISTRIBUTION
    for (let i = 0; i < 150; i++) users.push(createUser("EMPLOYEE"));
    for (let i = 0; i < 15; i++) users.push(createUser("MANAGER"));
    for (let i = 0; i < 8; i++) users.push(createUser("HR"));
    for (let i = 0; i < 5; i++) users.push(createUser("ADMIN"));
    for (let i = 0; i < 2; i++) users.push(createUser("SUPER_ADMIN"));

    await User.insertMany(users);

    console.log(`✅ ${users.length} realistic users seeded`);
    console.log("🔐 Login password for ALL users: Demo@123");

    process.exit(0);
  } catch (err) {
    console.error("❌ User seeding failed:", err);
    process.exit(1);
  }
})();
