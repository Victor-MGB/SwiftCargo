const mongoose = require("mongoose");

/*
  An Order represents one shipment/parcel with one tracking code.

  source: "registered" -> created via client cart checkout (client field is set)
  source: "guest"      -> created manually by admin for a walk-in / non-account client
                          (guestDetails holds their info instead of a User reference)

  status is the ADMIN-FACING lifecycle of the whole order:
    pending_approval -> awaiting_payment -> paid_pending_confirmation -> approved -> in_transit -> delivered
  (admin can also reject at pending_approval or awaiting_payment stages -> "rejected")

  The client/guest never sees a location or status change until isApproved on
  that specific field/update is true. See LocationUpdate model for the map
  history + pending/approved location changes.
*/

const guestDetailsSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    address: { type: String, required: true },
    country: { type: String, required: true },
    city: { type: String, trim: true },
  },
  { _id: false }
);

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    nameSnapshot: { type: String, required: true }, // preserved in case product changes later
    priceSnapshot: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    trackingCode: { type: String, required: true, unique: true, index: true },

    source: { type: String, enum: ["registered", "guest"], required: true },

    // set only when source = "registered"
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },

    // set only when source = "guest"
    guestDetails: { type: guestDetailsSchema, default: null },

    // shipping/receiving details common to both flows
    shippingAddress: { type: String, required: true },
    shippingCountry: { type: String, required: true },
    shippingCity: { type: String, trim: true },
    recipientName: { type: String, trim: true },
    recipientPhone: { type: String, trim: true },

    items: { type: [orderItemSchema], default: [] },
    totalAmount: { type: Number, required: true, min: 0 },

    // Order lifecycle - fully admin controlled
    status: {
      type: String,
      enum: [
        "pending_approval",
        "awaiting_payment",
        "paid_pending_confirmation",
        "approved",
        "in_transit",
        "delivered",
        "rejected",
      ],
      default: "pending_approval",
    },

    // whether the order itself (its existence/creation) has been approved by admin
    isOrderApproved: { type: Boolean, default: false },

    adminNote: { type: String, trim: true }, // e.g. "checkpoint update", visible to client once approved

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // admin who created it, if guest order
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
