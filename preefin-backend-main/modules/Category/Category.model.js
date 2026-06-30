const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    categoryName: { type: String, required: true, unique: true, trim: true },
    description:  { type: String },
    relatedField: { type: String },   // e.g. "Vendor Name dropdown", "Order Name dropdown"
    status:       { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", categorySchema);