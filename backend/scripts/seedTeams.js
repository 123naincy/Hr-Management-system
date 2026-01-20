require("dotenv").config();
const mongoose = require("mongoose");
const Department = require("../src/models/department.model");
const Team = require("../src/models/team.model");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const engineering = await Department.findOne({ name: "Engineering" });
  const hr = await Department.findOne({ name: "Human Resources" });
  const sales = await Department.findOne({ name: "Sales" });

  const teams = [
    { name: "Frontend Team", department: engineering._id },
    { name: "Backend Team", department: engineering._id },
    { name: "QA Team", department: engineering._id },
    { name: "HR Operations", department: hr._id },
    { name: "Recruitment", department: hr._id },
    { name: "Sales North", department: sales._id },
    { name: "Sales South", department: sales._id }
  ];

  for (const team of teams) {
    await Team.updateOne(
      { name: team.name },
      team,
      { upsert: true }
    );
  }

  console.log("✅ Teams seeded");
  process.exit(0);
})();
