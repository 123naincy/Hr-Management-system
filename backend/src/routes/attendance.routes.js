const router = require("express").Router();

router.post("/", (req, res) => {
  res.status(501).json({ message: "Attendance API pending" });
});

module.exports = router;
