const mongoose = require("mongoose");

const investorSchema = new mongoose.Schema(
  {
    investorId:       { type: String, required: true, unique: true },
    date:             { type: Date, required: true },
    investorName:     { type: String, required: true },
    investedAmount:   { type: Number, default: 0 },
    investorPercent:  { type: Number, default: 0 },
    totalReturnDue:   { type: Number, default: 0 },
    totalPaidBack:    { type: Number, default: 0 },
    remainingPayable: { type: Number, default: 0 },
    status:           { type: String, enum: ["Active", "Closed"], default: "Active" },
    notes:            { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Investor", investorSchema);