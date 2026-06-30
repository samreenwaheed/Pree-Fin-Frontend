const mongoose = require("mongoose");

const businessExpenseSchema = new mongoose.Schema(
  {
    expenseType:  { type: String, required: true },
    description:  { type: String },
    totalExpense: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BusinessExpense", businessExpenseSchema);