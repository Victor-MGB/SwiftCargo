const PaymentProof = require("../models/PaymentProof");
const Order = require("../models/Order");
const { notify } = require("../utils/notify");

// POST /api/orders/:orderId/payment-proof (client only)
async function uploadProof(req, res) {
  try {
    const order = await Order.findById(req.params.orderId);
    if (!order) return res.status(404).json({ message: "Order not found." });
    if (String(order.client) !== String(req.user._id)) {
      return res.status(403).json({ message: "This isn't your order." });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Please attach an image of your payment proof." });
    }

    const proof = await PaymentProof.create({
      order: order._id,
      client: req.user._id,
      fileUrl: `/uploads/payment-proofs/${req.file.filename}`,
      note: req.body.note,
    });

    order.status = "paid_pending_confirmation";
    await order.save();

    res.status(201).json({ paymentProof: proof });
  } catch (err) {
    res.status(500).json({ message: "Could not upload payment proof.", error: err.message });
  }
}

// GET /api/admin/payment-proofs (admin only)
async function listProofs(req, res) {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const proofs = await PaymentProof.find(filter)
    .populate("client", "name email")
    .populate("order", "trackingCode totalAmount")
    .sort({ createdAt: -1 });
  res.json({ paymentProofs: proofs });
}

// PUT /api/admin/payment-proofs/:id/review (admin only)
// body: { status: "approved" | "rejected" }
async function reviewProof(req, res) {
  try {
    const { status } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be 'approved' or 'rejected'." });
    }

    const proof = await PaymentProof.findById(req.params.id).populate("order");
    if (!proof) return res.status(404).json({ message: "Payment proof not found." });

    proof.status = status;
    proof.reviewedAt = new Date();
    proof.reviewedBy = req.user._id;
    await proof.save();

    const order = proof.order;
    if (order) {
      order.status = status === "approved" ? "approved" : "awaiting_payment";
      if (status === "approved") order.isOrderApproved = true;
      await order.save();

      await notify({
        user: proof.client,
        type: status === "approved" ? "payment_confirmed" : "payment_rejected",
        message:
          status === "approved"
            ? `Your payment for ${order.trackingCode} has been confirmed.`
            : `Your payment proof for ${order.trackingCode} could not be confirmed. Please re-check and re-upload.`,
        order: order._id,
      });
    }

    res.json({ paymentProof: proof });
  } catch (err) {
    res.status(500).json({ message: "Could not review payment proof.", error: err.message });
  }
}

module.exports = { uploadProof, listProofs, reviewProof };
