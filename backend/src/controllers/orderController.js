const Order = require("../models/Order");
const Product = require("../models/Product");
const LocationUpdate = require("../models/LocationUpdate");
const PaymentProof = require("../models/PaymentProof");
const { generateTrackingCode } = require("../utils/trackingCode");
const { notify } = require("../utils/notify");

async function uniqueTrackingCode() {
  let code;
  let exists = true;
  while (exists) {
    code = generateTrackingCode();
    exists = await Order.findOne({ trackingCode: code });
  }
  return code;
}

// ---------- REGISTERED CLIENT: CART CHECKOUT ----------

// POST /api/orders/checkout (client only)
// body: { items: [{ productId, quantity }], shippingAddress, shippingCountry, shippingCity, recipientName, recipientPhone }
async function checkout(req, res) {
  try {
    const { items, shippingAddress, shippingCountry, shippingCity, recipientName, recipientPhone } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ message: "Your cart is empty." });
    }
    if (!shippingAddress || !shippingCountry) {
      return res.status(400).json({ message: "Shipping address and country are required." });
    }

    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product || !product.isAvailable) {
        return res.status(400).json({ message: `Product not available: ${item.productId}` });
      }
      const quantity = Math.max(1, Number(item.quantity) || 1);
      orderItems.push({
        product: product._id,
        nameSnapshot: product.name,
        priceSnapshot: product.price,
        quantity,
      });
      totalAmount += product.price * quantity;
    }

    const trackingCode = await uniqueTrackingCode();

    const order = await Order.create({
      trackingCode,
      source: "registered",
      client: req.user._id,
      shippingAddress,
      shippingCountry,
      shippingCity,
      recipientName,
      recipientPhone,
      items: orderItems,
      totalAmount,
      status: "pending_approval",
      isOrderApproved: false,
    });

    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ message: "Checkout failed.", error: err.message });
  }
}

// GET /api/orders/mine (client only)
async function myOrders(req, res) {
  const orders = await Order.find({ client: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
}

// ---------- ADMIN: GUEST ORDER CREATION ----------

// POST /api/admin/orders/guest (admin only)
// body: { guestDetails: {...}, items: [{ nameSnapshot, priceSnapshot, quantity }], shippingAddress, shippingCountry, shippingCity }
async function createGuestOrder(req, res) {
  try {
    const { guestDetails, items, shippingAddress, shippingCountry, shippingCity, recipientName, recipientPhone, adminNote } = req.body;

    if (!guestDetails?.name || !guestDetails?.address || !guestDetails?.country) {
      return res.status(400).json({ message: "Guest name, address, and country are required." });
    }

    const orderItems = (items || []).map((it) => ({
      nameSnapshot: it.nameSnapshot || "Parcel",
      priceSnapshot: Number(it.priceSnapshot) || 0,
      quantity: Math.max(1, Number(it.quantity) || 1),
    }));

    const totalAmount = orderItems.reduce((sum, it) => sum + it.priceSnapshot * it.quantity, 0);
    const trackingCode = await uniqueTrackingCode();

    const order = await Order.create({
      trackingCode,
      source: "guest",
      guestDetails,
      shippingAddress: shippingAddress || guestDetails.address,
      shippingCountry: shippingCountry || guestDetails.country,
      shippingCity,
      recipientName,
      recipientPhone,
      items: orderItems,
      totalAmount,
      adminNote,
      status: "pending_approval",
      isOrderApproved: false,
      createdBy: req.user._id,
    });

    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ message: "Could not create guest order.", error: err.message });
  }
}

// ---------- ADMIN: LIST + MANAGE ALL ORDERS ----------

// GET /api/admin/orders (admin only)
async function listAllOrders(req, res) {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const orders = await Order.find(filter).populate("client", "name email").sort({ createdAt: -1 });
  res.json({ orders });
}

// GET /api/admin/orders/:id (admin only)
async function getOrderAdmin(req, res) {
  const order = await Order.findById(req.params.id).populate("client", "name email phone");
  if (!order) return res.status(404).json({ message: "Order not found." });

  const locationHistory = await LocationUpdate.find({ order: order._id }).sort({ createdAt: -1 });
  const paymentProofs = await PaymentProof.find({ order: order._id }).sort({ createdAt: -1 });

  res.json({ order, locationHistory, paymentProofs });
}

// PUT /api/admin/orders/:id/status (admin only)
// body: { status, adminNote }
async function updateOrderStatus(req, res) {
  try {
    const { status, adminNote } = req.body;
    const validStatuses = [
      "pending_approval",
      "awaiting_payment",
      "paid_pending_confirmation",
      "approved",
      "in_transit",
      "delivered",
      "rejected",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found." });

    order.status = status;
    if (adminNote !== undefined) order.adminNote = adminNote;
    if (status === "approved") order.isOrderApproved = true;
    await order.save();

    if (order.client) {
      const messages = {
        approved: `Your order (${order.trackingCode}) has been approved.`,
        rejected: `Your order (${order.trackingCode}) was rejected. ${adminNote || ""}`.trim(),
        in_transit: `Your parcel (${order.trackingCode}) is now in transit.`,
        delivered: `Your parcel (${order.trackingCode}) has been delivered.`,
      };
      if (messages[status]) {
        await notify({
          user: order.client,
          type: "status_changed",
          message: messages[status],
          order: order._id,
        });
      }
    }

    res.json({ order });
  } catch (err) {
    res.status(500).json({ message: "Could not update order status.", error: err.message });
  }
}

// ---------- PUBLIC / CLIENT: TRACKING LOOKUP ----------

// GET /api/track/:code (public - used by both landing page box and client dashboard)
async function trackByCode(req, res) {
  const order = await Order.findOne({ trackingCode: req.params.code.toUpperCase().trim() });

  if (!order) {
    return res.status(404).json({ message: "No parcel found with that tracking code." });
  }

  // Only expose approved state to the outside world.
  const latestApprovedLocation = await LocationUpdate.findOne({
    order: order._id,
    isApproved: true,
  }).sort({ approvedAt: -1 });

  const publicOrder = {
    trackingCode: order.trackingCode,
    status: order.isOrderApproved ? order.status : "pending_approval",
    items: order.items,
    totalAmount: order.totalAmount,
    shippingCity: order.shippingCity,
    shippingCountry: order.shippingCountry,
    adminNote: order.isOrderApproved ? order.adminNote : null,
    createdAt: order.createdAt,
  };

  res.json({
    order: publicOrder,
    location: latestApprovedLocation
      ? {
          label: latestApprovedLocation.label,
          lat: latestApprovedLocation.lat,
          lng: latestApprovedLocation.lng,
          statusNote: latestApprovedLocation.statusNote,
          updatedAt: latestApprovedLocation.approvedAt,
        }
      : null,
  });
}

module.exports = {
  checkout,
  myOrders,
  createGuestOrder,
  listAllOrders,
  getOrderAdmin,
  updateOrderStatus,
  trackByCode,
};
