require("dotenv").config();
const mongoose = require("mongoose");
const Role = require("../src/models/role.model");

const roles = [
  "EMPLOYEE",
  "MANAGER",
  "HR",
  "ADMIN",
  "SUPER_ADMIN"
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  for (const role of roles) {
    await Role.updateOne(
      { name: role },
      { name: role },
      { upsert: true }
    );
  }

  console.log("✅ Roles seeded");
  process.exit(0);
})();
