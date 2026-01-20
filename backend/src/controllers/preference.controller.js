const {
  updateTheme,
  getPreference
} = require("../services/preference/uiPreference.service");

exports.updateTheme = async (req, res, next) => {
  try {
    const pref = await updateTheme(req.user.id, req.body.theme);
    res.json(pref);
  } catch (err) {
    next(err);
  }
};

exports.getMyPreference = async (req, res, next) => {
  try {
    const pref = await getPreference(req.user.id);
    res.json(pref);
  } catch (err) {
    next(err);
  }
};
