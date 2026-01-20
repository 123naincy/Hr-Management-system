const router = require("express").Router();

router.get("/stats", (req, res) => {
  res.status(501).json({ message: "Admin API pending" });
});

module.exports = router;
