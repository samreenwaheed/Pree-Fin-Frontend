const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    employeeName:  { type: String, required: true },
    roleType:      { type: String },
    payroll:       { type: Number, default: 0 },
    contact:       { type: String },
    paymentMethod: { type: String, enum: ["Cheque", "Bank Transfer", "Cash"] },
    status:        { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);