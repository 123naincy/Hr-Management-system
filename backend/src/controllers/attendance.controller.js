const {
  markAttendance,
  getAttendanceByUser
} = require("../services/attendance/attendance.service");

exports.markAttendance = async (req, res, next) => {
  try {
    const record = await markAttendance({
      ...req.body,
      user: req.user.id
    });

    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
};

exports.myAttendance = async (req, res, next) => {
  try {
    const data = await getAttendanceByUser(req.user.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};
