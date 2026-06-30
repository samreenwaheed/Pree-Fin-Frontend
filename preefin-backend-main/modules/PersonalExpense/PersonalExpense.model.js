const mongoose = require("mongoose");

const personalExpenseSchema = new mongoose.Schema(
  {
    expenseType:  { type: String, required: true },
    description:  { type: String },
    totalExpense: { type: Number, default: 0 },
    date:         { type: Date, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PersonalExpense", personalExpenseSchema);