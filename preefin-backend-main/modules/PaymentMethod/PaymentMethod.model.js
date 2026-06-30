const mongoose = require("mongoose");

const paymentMethodSchema = new mongoose.Schema(
  {
    method:       { type: String, required: true },
    description:  { type: String },
    totalExpense: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PaymentMethod", paymentMethodSchema);