const router = require("express").Router();

router.get("/audit", (req, res) => {
  res.status(501).json({ message: "SuperAdmin audit pending" });
});

module.exports = router;
