const mongoose = require("mongoose");

const inflowSchema = new mongoose.Schema(
  {
    inflowId:        { type: String, required: true, unique: true },
    date:            { type: Date, required: true },
    inflowType:      { type: String },
    sourceType:      { type: String },
    amount:          { type: Number, required: true },
    addedToBusiness: { type: Boolean, default: false },
    businessAmount:  { type: Number, default: 0 },
    ownerKeptAmount: { type: Number, default: 0 },
    linkedRecordId:  { type: String },
    notes:           { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inflow", inflowSchema);