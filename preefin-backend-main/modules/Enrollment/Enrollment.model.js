const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema(
  {
    enrollmentId:      { type: String, required: true, unique: true },
    studentId:         { type: String },
    courseId:          { type: String },
    instructorId:      { type: String },
    agreedFee:         { type: Number, default: 0 },
    discount:          { type: Number, default: 0 },
    finalFee:          { type: Number, default: 0 },
    paidFee:           { type: Number, default: 0 },
    remainingFee:      { type: Number, default: 0 },
    paymentStatus:     { type: String, enum: ["Paid", "Partial", "Unpaid"], default: "Unpaid" },
    lastPaymentDate:   { type: Date },
    lastPaymentMethod: { type: String, enum: ["Cash", "Bank Transfer", "JazzCash", "EasyPaisa", "Cheque"] },
    enrollmentDate:    { type: Date },
    status:            { type: String, enum: ["Active", "Inactive", "Completed"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enrollment", enrollmentSchema);