const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },   // e.g. "ORD-001"
    orderName: { type: String },                               // e.g. "ABC Supplier"
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    customerName: { type: String },                            // denormalised for fast display
    quantity: { type: Number, required: true },
    date: { type: Date, required: true },
    revenue: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    expense: { type: Number, default: 0 },
    profit: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["Pending", "Completed", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);