const router = require("express").Router();
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const User = require("../models/user.model");

// LOGIN
router.post("/login", authController.login);

// LOAD CURRENT USER (FOR FRONTEND)
router.get("/me", authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.id).select(
    "_id name email role"
  );

  res.json({ user });
});

module.exports = router;
