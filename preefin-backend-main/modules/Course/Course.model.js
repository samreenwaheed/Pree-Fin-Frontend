const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    courseId:     { type: String, required: true, unique: true },
    courseName:   { type: String, required: true },
    category:     { type: String },
    duration:     { type: String },
    instructorId: { type: String },
    status:       { type: String, enum: ["Active", "Inactive"], default: "Active" },
    notes:        { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);