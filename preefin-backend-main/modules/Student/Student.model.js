const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    studentId:   { type: String, required: true, unique: true },
    studentName: { type: String, required: true },
    fatherName:  { type: String },
    phone:       { type: String },
    email:       { type: String },
    gender:      { type: String, enum: ["Male", "Female"] },
    joinDate:    { type: Date },
    status:      { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);