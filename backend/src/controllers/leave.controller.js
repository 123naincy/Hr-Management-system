const {
  applyLeave,
  getLeavesByUser
} = require("../services/leave/leave.service");

exports.applyLeave = async (req, res, next) => {
  try {
    const leave = await applyLeave({
      ...req.body,
      user: req.user.id
    });

    res.status(201).json(leave);
  } catch (err) {
    next(err);
  }
};

exports.myLeaves = async (req, res, next) => {
  try {
    const leaves = await getLeavesByUser(req.user.id);
    res.json(leaves);
  } catch (err) {
    next(err);
  }
};
