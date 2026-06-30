const mongoose = require("mongoose");

const typeSchema = new mongoose.Schema(
  {
    typeName:     { type: String, required: true, unique: true, trim: true },
    description:  { type: String },
    applicableTo: {
      type: String,
      enum: ["Expense Log", "Payment Log", "Expense Log / Payment Log", "Expense Log / Vendor Table"],
      required: true,
    },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Type", typeSchema);