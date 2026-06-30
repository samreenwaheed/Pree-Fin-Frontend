const mongoose = require("mongoose");

const familyExpenseSchema = new mongoose.Schema(
  {
    familyMemberName: { type: String, required: true },
    notes:            { type: String },
    totalExpense:     { type: Number, default: 0 },
    date:             { type: Date, required: true },
    contact:          { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("FamilyExpense", familyExpenseSchema);