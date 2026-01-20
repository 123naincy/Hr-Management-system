const router = require("express").Router();

router.get("/", (req, res) => {
  res.status(501).json({ message: "Payroll API pending" });
});

module.exports = router;
