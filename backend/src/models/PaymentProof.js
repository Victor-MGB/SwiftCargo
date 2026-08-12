const mongoose = require("mongoose");

/*
  Registered clients upload proof of payment (screenshot/receipt) from their
  dashboard after paying admin via WhatsApp/Telegram off-platform. Guest
  orders skip this entirely - admin just marks payment confirmed manually
  based on the off-platform conversation.
*/

const paymentProofSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true, index: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    fileUrl: { type: String, required: true }, // path served from /uploads/payment-proofs
    note: { type: String, trim: true },

    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    reviewedAt: { type: Date, default: null },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PaymentProof", paymentProofSchema);
