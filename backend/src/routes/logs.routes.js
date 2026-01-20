const router = require("express").Router();

router.get("/", (req, res) => {
  res.status(501).json({ message: "Logs API pending" });
});

module.exports = router;
