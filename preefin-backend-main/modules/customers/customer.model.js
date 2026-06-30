const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    totalOrders: { type: Number, default: 0 },
     phoneNo:      { type: String, required: true, unique: true },
    companyName: { type: String, required: true },
    totalRevenue: { type: Number, default: 0 },
    totalExpense: { type: Number, default: 0 },
    totalProfit: { type: Number, default: 0 },
    address: { type: String },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Customer", customerSchema);