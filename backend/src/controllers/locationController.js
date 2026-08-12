const LocationUpdate = require("../models/LocationUpdate");
const Order = require("../models/Order");
const { notify } = require("../utils/notify");

// POST /api/admin/orders/:orderId/location (admin only)
// body: { label, lat, lng, statusNote }
// Creates a new pending location update. Does NOT show to client until approved.
async function proposeLocationUpdate(req, res) {
  try {
    const { label, lat, lng, statusNote } = req.body;
    const order = await Order.findById(req.params.orderId);

    if (!order) return res.status(404).json({ message: "Order not found." });
    if (lat === undefined || lng === undefined || !label) {
      return res.status(400).json({ message: "Label, latitude, and longitude are required." });
    }

    const update = await LocationUpdate.create({
      order: order._id,
      label,
      lat,
      lng,
      statusNote,
      isApproved: false,
      createdBy: req.user._id,
    });

    res.status(201).json({ locationUpdate: update });
  } catch (err) {
    res.status(500).json({ message: "Could not propose location update.", error: err.message });
  }
}

// PUT /api/admin/locations/:id/approve (admin only)
async function approveLocationUpdate(req, res) {
  try {
    const update = await LocationUpdate.findById(req.params.id).populate("order");
    if (!update) return res.status(404).json({ message: "Location update not found." });

    update.isApproved = true;
    update.approvedAt = new Date();
    await update.save();

    const order = update.order;
    if (order?.client) {
      await notify({
        user: order.client,
        type: "location_updated",
        message: `New location update for ${order.trackingCode}: ${update.label}`,
        order: order._id,
      });
    }

    res.json({ locationUpdate: update });
  } catch (err) {
    res.status(500).json({ message: "Could not approve location update.", error: err.message });
  }
}

// GET /api/admin/orders/:orderId/locations (admin only - full history incl. pending)
async function listLocationHistory(req, res) {
  const updates = await LocationUpdate.find({ order: req.params.orderId }).sort({ createdAt: -1 });
  res.json({ locationHistory: updates });
}

// DELETE /api/admin/locations/:id (admin only - discard a pending proposal)
async function deleteLocationUpdate(req, res) {
  const update = await LocationUpdate.findById(req.params.id);
  if (!update) return res.status(404).json({ message: "Location update not found." });
  if (update.isApproved) {
    return res.status(400).json({ message: "Cannot delete an already-approved location update." });
  }
  await update.deleteOne();
  res.json({ message: "Pending location update discarded." });
}

module.exports = {
  proposeLocationUpdate,
  approveLocationUpdate,
  listLocationHistory,
  deleteLocationUpdate,
};
