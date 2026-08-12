const express = require("express");
const router = express.Router();
const { trackByCode } = require("../controllers/orderController");

// Public - used by the landing page tracking box AND the logged-in client
// dashboard (same lookup either way).
router.get("/:code", trackByCode);

module.exports = router;
