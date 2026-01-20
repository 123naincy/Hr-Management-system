const mongoose = require("mongoose");
const UI = require("../constants/uiPreferences.constants");

const userPreferenceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
    theme: {
      type: String,
      enum: [UI.THEME_LIGHT, UI.THEME_DARK],
      default: UI.DEFAULT_THEME
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserPreference", userPreferenceSchema);
