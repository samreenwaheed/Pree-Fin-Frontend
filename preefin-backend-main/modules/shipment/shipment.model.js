const mongoose = require("mongoose");

const shipmentSchema = new mongoose.Schema(
  {
    orderId:      { type: String, required: true },
    vendorName:   { type: String, required: true },
    shipmentDate: { type: Date, required: true },
    amount:       { type: Number, required: true },
    status:       { type: String, enum: ["In Transit", "Shipped", "Processing", "Delivered", "Pending"], default: "Pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Shipment", shipmentSchema);