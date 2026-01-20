require("dotenv").config();
const mongoose = require("mongoose");
const Department = require("../src/models/department.model");

const departments = [
  "Engineering",
  "Human Resources",
  "Finance",
  "Sales",
  "Operations"
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  for (const name of departments) {
    await Department.updateOne(
      { name },
      { name },
      { upsert: true }
    );
  }

  console.log("✅ Departments seeded");
  process.exit(0);
})();
