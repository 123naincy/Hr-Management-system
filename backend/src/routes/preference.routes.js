const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    theme: "light"
  });
});

module.exports = router;
