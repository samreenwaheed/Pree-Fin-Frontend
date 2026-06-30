const mongoose = require("mongoose");

const settlementSchema = new mongoose.Schema(
  {
    settlementType: { type: String, required: true, unique: true, trim: true },
    description:    { type: String },
    applicableTo:   { type: String, default: "Expense only" },
    status:         { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Settlement", settlementSchema);