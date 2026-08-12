const mongoose = require("mongoose");

/*
  In-app notifications only - no email/SMS/push. Rendered from a bell icon
  in both the client and admin dashboards. Created server-side whenever a
  relevant admin action happens (order approved, location updated, payment
  proof reviewed, etc).
*/

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },

    type: {
      type: String,
      enum: [
        "order_approved",
        "order_rejected",
        "location_updated",
        "payment_proof_received",
        "payment_confirmed",
        "payment_rejected",
        "status_changed",
        "general",
      ],
      default: "general",
    },

    message: { type: String, required: true },
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", default: null },

    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
