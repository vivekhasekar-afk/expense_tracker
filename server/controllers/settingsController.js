const Settings = require("../models/Settings");

// Get settings
const getSettings = async (req, res) => {
  let settings = await Settings.findOne({ user: req.user._id });

  if (!settings) {
    settings = await Settings.create({
      user: req.user._id,
    });
  }

  res.json(settings);
};

// Update settings
const updateSettings = async (req, res) => {
  let settings = await Settings.findOne({ user: req.user._id });

  if (!settings) {
    settings = await Settings.create({
      user: req.user._id,
    });
  }

  settings.theme = req.body.theme;
  settings.currency = req.body.currency;
  settings.notifications = req.body.notifications;
  settings.name = req.body.name;
  settings.email = req.body.email;

  await settings.save();

  res.json(settings);
};

module.exports = {
  getSettings,
  updateSettings,
};