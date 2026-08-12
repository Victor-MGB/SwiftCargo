const User = require("../models/User");
const Order = require("../models/Order");
const PaymentProof = require("../models/PaymentProof");

// GET /api/admin/dashboard-stats (admin only)
async function dashboardStats(req, res) {
  const [totalClients, totalOrders, pendingOrders, pendingProofs, ordersInTransit] = await Promise.all([
    User.countDocuments({ role: "client" }),
    Order.countDocuments(),
    Order.countDocuments({ status: "pending_approval" }),
    PaymentProof.countDocuments({ status: "pending" }),
    Order.countDocuments({ status: "in_transit" }),
  ]);

  res.json({
    totalClients,
    totalOrders,
    pendingOrders,
    pendingProofs,
    ordersInTransit,
  });
}

// GET /api/admin/clients (admin only - all registered client activity)
async function listClients(req, res) {
  const clients = await User.find({ role: "client" }).select("-password").sort({ createdAt: -1 });

  const clientsWithOrderCounts = await Promise.all(
    clients.map(async (c) => {
      const orderCount = await Order.countDocuments({ client: c._id });
      return { ...c.toObject(), orderCount };
    })
  );

  res.json({ clients: clientsWithOrderCounts });
}

// GET /api/admin/clients/:id (admin only - single client's full activity)
async function getClientActivity(req, res) {
  const client = await User.findById(req.params.id).select("-password");
  if (!client) return res.status(404).json({ message: "Client not found." });

  const orders = await Order.find({ client: client._id }).sort({ createdAt: -1 });
  res.json({ client, orders });
}

module.exports = { dashboardStats, listClients, getClientActivity };
