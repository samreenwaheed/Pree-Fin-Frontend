const Instructor = require("./Instructor.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllInstructors = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["instructorId", "instructorName", "speciality"]) };
    if (req.query.status) filter.status = req.query.status;
 
    const result = await paginate(Instructor, filter, req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getInstructorById = async (req, res) => {
  try {
    const data = await Instructor.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Instructor not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createInstructor = async (req, res) => {
  try {
    const data = await Instructor.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateInstructor = async (req, res) => {
  try {
    const data = await Instructor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Instructor not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteInstructor = async (req, res) => {
  try {
    const data = await Instructor.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Instructor not found" });
    res.status(200).json({ success: true, message: "Instructor deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};