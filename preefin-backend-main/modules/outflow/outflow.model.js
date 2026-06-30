const mongoose = require("mongoose");

const outflowSchema = new mongoose.Schema(
  {
    date:                { type: Date, required: true },
    vendorName:          { type: String },
    type:                { type: String, enum: ["Expense", "Payment"] },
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

module.exports = mongoose.model("Outflow", outflowSchema);