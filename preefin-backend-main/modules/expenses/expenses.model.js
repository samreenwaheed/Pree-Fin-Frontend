const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    date:                { type: Date, required: true },
    vendorName:          { type: String },
    orderName:           { type: String },
    employeeName:        { type: String },
    familyMemberName:    { type: String },
    businessExpenseType: { type: String },
    personalExpenseType: { type: String },
    category:            { type: String },
    amount:              { type: Number, required: true },
    settlement:          { type: String, enum: ["Credit", "Paid Now"] },
    paymentMethod:       { type: String, enum: ["Bank", "Cash", "JazzCash", "Card", "Cheque"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);