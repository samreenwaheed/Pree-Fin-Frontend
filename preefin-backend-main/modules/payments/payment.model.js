const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    date:          { type: Date, required: true },
    vendorName:    { type: String },
    orderName:     { type: String },
    amount:        { type: Number, required: true },
    paymentMethod: { type: String, enum: ["Bank", "Cash", "JazzCash", "Card", "Cheque"] },
    note:          { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);