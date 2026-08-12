const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/auth");
const { uploadPaymentProof } = require("../utils/upload");
const { checkout, myOrders } = require("../controllers/orderController");
const { uploadProof } = require("../controllers/paymentProofController");

router.post("/checkout", requireAuth, checkout);
router.get("/mine", requireAuth, myOrders);
router.post("/:orderId/payment-proof", requireAuth, uploadPaymentProof.single("proof"), uploadProof);

module.exports = router;
