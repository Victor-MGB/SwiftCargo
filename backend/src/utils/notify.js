const Notification = require("../models/Notification");

// Central place to create in-app notifications so every controller does it
// the same way. Never throws - a failed notification should not break the
// action that triggered it.
async function notify({ user, type = "general", message, order = null }) {
  try {
    if (!user) return;
    await Notification.create({ user, type, message, order });
  } catch (err) {
    console.error("Failed to create notification:", err.message);
  }
}

module.exports = { notify };
