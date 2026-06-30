const mongoose = require("mongoose");

const instructorSchema = new mongoose.Schema(
  {
    instructorId:   { type: String, required: true, unique: true },
    instructorName: { type: String, required: true },
    speciality:     { type: String },
    phone:          { type: String },
    email:          { type: String },
    salaryType:     { type: String, enum: ["Monthly", "Per Course"] },
    status:         { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Instructor", instructorSchema);