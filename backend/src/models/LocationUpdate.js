const mongoose = require("mongoose");

/*
  Every time admin moves the marker for a tracking code, a new LocationUpdate
  is created with isApproved = false. The client only ever sees the most
  recent update where isApproved = true. This gives a full history/audit
  trail while keeping the "pending until approved" rule for every change.
*/

const locationUpdateSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true, index: true },

    label: { type: String, required: true, trim: true }, // e.g. "Lagos Sorting Facility"
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },

    statusNote: { type: String, trim: true }, // e.g. "Checkpoint - customs clearance"

    isApproved: { type: Boolean, default: false },
    approvedAt: { type: Date, default: null },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // admin
  },
  { timestamps: true }
);

module.exports = mongoose.model("LocationUpdate", locationUpdateSchema);
