const UI = require("../constants/uiPreferences.constants");

exports.themeValidation = (req, res, next) => {
  const { theme } = req.body;

  if (![UI.THEME_LIGHT, UI.THEME_DARK].includes(theme)) {
    return res.status(400).json({ message: "Invalid theme value" });
  }

  next();
};
