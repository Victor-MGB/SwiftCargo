const Product = require("../models/Product");

// GET /api/products (public - storefront)
async function listProducts(req, res) {
  const products = await Product.find({ isAvailable: true }).sort({ createdAt: -1 });
  res.json({ products });
}

// GET /api/products/:id (public)
async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  res.json({ product });
}

// POST /api/admin/products (admin only)
async function createProduct(req, res) {
  try {
    const { name, description, price, category } = req.body;

    if (!name || !description || !price) {
      return res.status(400).json({ message: "Name, description, and price are required." });
    }
    if (!req.file) {
      return res.status(400).json({ message: "A product image is required." });
    }

    const product = await Product.create({
      name,
      description,
      price: Number(price),
      category,
      imageUrl: `/uploads/products/${req.file.filename}`,
      createdBy: req.user._id,
    });

    res.status(201).json({ product });
  } catch (err) {
    res.status(500).json({ message: "Could not create product.", error: err.message });
  }
}

// PUT /api/admin/products/:id (admin only)
async function updateProduct(req, res) {
  try {
    const { name, description, price, category, isAvailable } = req.body;
    const update = {};

    if (name !== undefined) update.name = name;
    if (description !== undefined) update.description = description;
    if (price !== undefined) update.price = Number(price);
    if (category !== undefined) update.category = category;
    if (isAvailable !== undefined) update.isAvailable = isAvailable;
    if (req.file) update.imageUrl = `/uploads/products/${req.file.filename}`;

    const product = await Product.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found." });

    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: "Could not update product.", error: err.message });
  }
}

// DELETE /api/admin/products/:id (admin only)
async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  res.json({ message: "Product deleted." });
}

// GET /api/admin/products (admin only - includes unavailable items)
async function listAllProductsAdmin(req, res) {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json({ products });
}

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  listAllProductsAdmin,
};
