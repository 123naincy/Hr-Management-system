require("dotenv").config(); // ✅ ADD THIS AT VERY TOP

const app = require("./app");
const { connectDB } = require("./config/db.config");

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Backend running on port ${PORT}`);
  });
});
