const mongoose = require("mongoose");

const ownerIncomeSchema = new mongoose.Schema(
  {
    incomeId:        { type: String, required: true, unique: true },
    date:            { type: Date, required: true },
    incomeType:      { type: String },
    sourceName:      { type: String },
    amount:          { type: Number, required: true },
    addedToBusiness: { type: Boolean, default: false },
    businessAmount:  { type: Number, default: 0 },
    ownerKeptAmount: { type: Number, default: 0 },
    notes:           { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("OwnerIncome", ownerIncomeSchema);