const mongoose = require("mongoose");
const Order = require("../orders/order.model");

// ── CHARITY LEDGER SCHEMA ───────────────────────────────────────────────────
// Charity is its own collection — a separate ledger, NOT a deduction inside
// the profit calculation. Profit stays "business profit" untouched; charity
// sits beside it as its own record per the spec: "stored separately and
// excluded from profit."
const charitySchema = new mongoose.Schema(
  {
    date:        { type: Date, required: true, default: Date.now },
    orderId:     { type: String },              // optional link to the order that generated it
    revenue:     { type: Number, required: true },
    percentage:  { type: Number, default: 1 },  // fixed at 1% per spec
    charityDue:  { type: Number, required: true },
    status:      { type: String, enum: ["Pending", "Paid"], default: "Pending" },
    notes:       { type: String },
  },
  { timestamps: true }
);

const Charity = mongoose.models.Charity || mongoose.model("Charity", charitySchema);

// ── CALCULATE CHARITY FOR A GIVEN REVENUE AMOUNT ────────────────────────────
// Charity = 1% × Revenue. This number is NEVER subtracted from profit —
// it's a parallel obligation tracked on its own.
exports.calculateCharity = (revenue, percentage = 1) => {
  return Math.round(((revenue * percentage) / 100) * 100) / 100;
};

// ── RECORD CHARITY FOR AN ORDER (called when an order is marked Completed) ──
exports.recordCharityForOrder = async (order) => {
  const charityDue = exports.calculateCharity(order.revenue, 1);
  return await Charity.create({
    date:       order.date,
    orderId:    order.orderId,
    revenue:    order.revenue,
    percentage: 1,
    charityDue,
    status:     "Pending",
    notes:      `Auto-generated from order ${order.orderId}`,
  });
};

// ── CHARITY SUMMARY (for dashboard / reports) ───────────────────────────────
exports.getCharitySummary = async () => {
  const orders = await Order.find({ status: "Completed" });
  const totalRevenue = orders.reduce((sum, o) => sum + (o.revenue || 0), 0);

  // Live calculation across all completed-order revenue
  const charityDue = exports.calculateCharity(totalRevenue, 1);

  // Ledger totals (if charity entries have been recorded/paid over time)
  const ledgerEntries = await Charity.find();
  const totalRecorded = ledgerEntries.reduce((sum, c) => sum + (c.charityDue || 0), 0);
  const totalPaid      = ledgerEntries.filter(c => c.status === "Paid")
                                       .reduce((sum, c) => sum + (c.charityDue || 0), 0);
  const totalPending    = totalRecorded - totalPaid;

  return {
    totalRevenue,
    charityPercentage: 1,
    charityDue,                 // 1% of total revenue, live
    ledger: {
      totalRecorded,
      totalPaid,
      totalPending,
      entryCount: ledgerEntries.length,
    },
    note: "Charity = 1% of Revenue. This amount is stored separately in its own ledger and is NOT subtracted from business profit.",
  };
};

exports.Charity = Charity;