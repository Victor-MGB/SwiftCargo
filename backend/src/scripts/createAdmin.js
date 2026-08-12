// Run with: npm run seed:admin
// Creates one admin account from the SEED_ADMIN_* values in .env.
// Safe to run multiple times - it won't duplicate an existing admin.

require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const User = require("../models/User");

async function run() {
  await connectDB();

  const name = process.env.SEED_ADMIN_NAME || "Admin";
  const email = (process.env.SEED_ADMIN_EMAIL || "admin@swiftcargo.com").toLowerCase().trim();
  const password = process.env.SEED_ADMIN_PASSWORD || "changeme123";

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Admin already exists for ${email}. Nothing to do.`);
    process.exit(0);
  }

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed, role: "admin" });

  console.log(`Admin account created:\n  email: ${email}\n  password: ${password}\nChange this password after first login.`);
  process.exit(0);
}

run().catch((err) => {
  console.error("Failed to seed admin:", err.message);
  process.exit(1);
});
