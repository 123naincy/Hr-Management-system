require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../src/models/user.model");
const { hashPassword } = require("../src/utils/encryption.utils");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const exists = await User.findOne({ role: "SUPER_ADMIN" });
  if (exists) {
    console.log("Super Admin already exists");
    process.exit(0);
  }

  const passwordHash = await hashPassword("ChangeMe@123");

  await User.create({
    name: "System Owner",
    email: "superadmin@system.local",
    passwordHash,
    role: "SUPER_ADMIN",
    isActive: true
  });

  console.log("✅ Super Admin seeded");
  process.exit(0);
})();
