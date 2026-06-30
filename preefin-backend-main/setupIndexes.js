// setupIndexes.js  —  run with:  node setupIndexes.js
// Adds indexes to speed up the most common queries (per plan section 21):
// customer phone, businessId, order date, payment date.
require("dotenv").config();
const mongoose = require("mongoose");

async function setupIndexes() {
  const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/PREEFIN";

  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅  Connected to MongoDB");

    const db = mongoose.connection.db;

    // ── Customers: search by phone number ──────────────────────────────────
    await db.collection("customers").createIndex({ phoneNo: 1 });
    console.log("📇  Index added: customers.phoneNo");

    // ── Orders: search/filter by date, customer, status ─────────────────────
    await db.collection("orders").createIndex({ date: 1 });
    await db.collection("orders").createIndex({ customerName: 1 });
    await db.collection("orders").createIndex({ status: 1 });
    console.log("📇  Indexes added: orders.date, orders.customerName, orders.status");

    // ── Payments: search/filter by date ──────────────────────────────────────
    await db.collection("payments").createIndex({ date: 1 });
    console.log("📇  Index added: payments.date");

    // ── Expenses: search/filter by date and category ────────────────────────
    await db.collection("expenses").createIndex({ date: 1 });
    await db.collection("expenses").createIndex({ category: 1 });
    console.log("📇  Indexes added: expenses.date, expenses.category");

    // ── Users: login lookups by email (also enforces uniqueness faster) ─────
    await db.collection("users").createIndex({ email: 1 }, { unique: true });
    console.log("📇  Index added: users.email");

    // ── Audit logs: filter by module/action/date ─────────────────────────────
    await db.collection("auditlogs").createIndex({ module: 1 });
    await db.collection("auditlogs").createIndex({ timestamp: -1 });
    console.log("📇  Indexes added: auditlogs.module, auditlogs.timestamp");

    console.log("\n🎉  All indexes created successfully!");

    // Show all indexes per collection for verification
    const collections = ["customers", "orders", "payments", "expenses", "users", "auditlogs"];
    for (const col of collections) {
      const indexes = await db.collection(col).indexes();
      console.log(`\n📋  ${col}:`, indexes.map((i) => i.name).join(", "));
    }
  } catch (err) {
    console.error("❌  Index setup failed:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("\n🔌  Disconnected from MongoDB");
  }
}

setupIndexes();