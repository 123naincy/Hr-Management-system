const express = require("express");
const cors = require("cors");

const { errorHandler } = require("./middlewares/errorHandler.middleware");

const app = express();

// =========================
// CORE MIDDLEWARES
// =========================
app.use(cors());
app.use(express.json());

// =========================
// HEALTH CHECK
// =========================
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    service: "Office Management Backend",
    time: new Date().toISOString()
  });
});

// =========================
// ROUTES REGISTRATION
// =========================
const authRoutes = require("./routes/auth.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const preferenceRoutes = require("./routes/preference.routes");

// after middlewares
app.use("/api/preferences", preferenceRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/attendance", require("./routes/attendance.routes"));
app.use("/api/leaves", require("./routes/leave.routes"));
app.use("/api/payroll", require("./routes/payroll.routes"));
app.use("/api/logs", require("./routes/logs.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/super-admin", require("./routes/superAdmin.routes"));

// =========================
// GLOBAL ERROR HANDLER (LAST)
// =========================
app.use(errorHandler);

module.exports = app;
