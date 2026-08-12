const express = require("express");
const router = express.Router();
const { listProducts, getProduct } = require("../controllers/productController");

// Public storefront - anyone can browse
router.get("/", listProducts);
router.get("/:id", getProduct);

module.exports = router;
