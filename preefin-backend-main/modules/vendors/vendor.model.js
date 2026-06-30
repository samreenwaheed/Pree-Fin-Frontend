const mongoose = require("mongoose");

const vendorSchema = new mongoose.Schema(
  {
    vendorName:          { type: String, required: true },
    serviceType:         { type: String },
    openingPayableBalance: { type: Number, default: 0 },
    totalPayable:        { type: Number, default: 0 },
    totalPaid:           { type: Number, default: 0 },
    remainingBalance:    { type: Number, default: 0 },
    address:             { type: String },
    contact:             { type: String },
    orderName:           { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vendor", vendorSchema);