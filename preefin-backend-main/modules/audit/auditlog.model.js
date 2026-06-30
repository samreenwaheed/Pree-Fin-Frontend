const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    userId:    { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    userName:  { type: String },
    action:    { type: String, required: true, enum: ["CREATE", "UPDATE", "DELETE", "LOGIN", "LOGIN_FAILED"] },
    module:    { type: String, required: true },   // e.g. "Customer", "Order", "Expense"
    recordId:  { type: String },                    // the _id of the affected document
    oldValue:  { type: mongoose.Schema.Types.Mixed },
    newValue:  { type: mongoose.Schema.Types.Mixed },
    ipAddress: { type: String },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);