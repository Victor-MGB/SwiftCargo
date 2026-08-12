const express = require("express");
const router = express.Router();
const { requireAuth, requireAdmin } = require("../middleware/auth");
const { uploadProductImage } = require("../utils/upload");

const {
  createProduct,
  updateProduct,
  deleteProduct,
  listAllProductsAdmin,
} = require("../controllers/productController");

const {
  createGuestOrder,
  listAllOrders,
  getOrderAdmin,
  updateOrderStatus,
} = require("../controllers/orderController");

const {
  proposeLocationUpdate,
  approveLocationUpdate,
  listLocationHistory,
  deleteLocationUpdate,
} = require("../controllers/locationController");

const { listProofs, reviewProof } = require("../controllers/paymentProofController");

const { dashboardStats, listClients, getClientActivity } = require("../controllers/adminController");

// All routes below require an authenticated admin
router.use(requireAuth, requireAdmin);

// Dashboard overview
router.get("/dashboard-stats", dashboardStats);

// Client activity
router.get("/clients", listClients);
router.get("/clients/:id", getClientActivity);

// Products (storefront management)
router.get("/products", listAllProductsAdmin);
router.post("/products", uploadProductImage.single("image"), createProduct);
router.put("/products/:id", uploadProductImage.single("image"), updateProduct);
router.delete("/products/:id", deleteProduct);

// Orders (registered + guest, unified queue)
router.get("/orders", listAllOrders);
router.get("/orders/:id", getOrderAdmin);
router.post("/orders/guest", createGuestOrder);
router.put("/orders/:id/status", updateOrderStatus);

// Map / location updates (pending -> approve workflow)
router.get("/orders/:orderId/locations", listLocationHistory);
router.post("/orders/:orderId/location", proposeLocationUpdate);
router.put("/locations/:id/approve", approveLocationUpdate);
router.delete("/locations/:id", deleteLocationUpdate);

// Payment proof review
router.get("/payment-proofs", listProofs);
router.put("/payment-proofs/:id/review", reviewProof);

module.exports = router;
