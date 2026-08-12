const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/auth");
const { listNotifications, markRead, markAllRead } = require("../controllers/notificationController");

router.get("/", requireAuth, listNotifications);
router.put("/read-all", requireAuth, markAllRead);
router.put("/:id/read", requireAuth, markRead);

module.exports = router;
