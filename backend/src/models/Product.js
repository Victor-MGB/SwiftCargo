const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 }, // stored in USD
    imageUrl: { type: String, required: true }, // path served from /uploads/products
    category: { type: String, trim: true, default: "General" },
    isAvailable: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // admin who posted it
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
