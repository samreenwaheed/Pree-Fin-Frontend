const mongoose = require("mongoose");

const lenderSchema = new mongoose.Schema(
  {
    lenderId:        { type: String, required: true, unique: true },
    date:            { type: Date, required: true },
    lenderName:      { type: String, required: true },
    loanAmount:      { type: Number, default: 0 },
    addedToBusiness: { type: Boolean, default: false },
    businessAmount:  { type: Number, default: 0 },
    ownerKeptAmount: { type: Number, default: 0 },
    totalReturned:   { type: Number, default: 0 },
    remainingAmount: { type: Number, default: 0 },
    dueDate:         { type: Date },
    responsibility:  { type: String, enum: ["Business", "Owner Personal"] },
    status:          { type: String, enum: ["Active", "Pending", "Closed"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lender", lenderSchema);