const Enrollment = require("./Enrollment.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllEnrollments = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["enrollmentId", "studentId", "courseId"]) };
    if (req.query.paymentStatus) filter.paymentStatus = req.query.paymentStatus;
    if (req.query.status) filter.status = req.query.status;
 
    const result = await paginate(Enrollment, filter, req.query, "enrollmentDate");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getEnrollmentById = async (req, res) => {
  try {
    const data = await Enrollment.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Enrollment not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createEnrollment = async (req, res) => {
  try {
    const data = await Enrollment.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateEnrollment = async (req, res) => {
  try {
    const data = await Enrollment.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Enrollment not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteEnrollment = async (req, res) => {
  try {
    const data = await Enrollment.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Enrollment not found" });
    res.status(200).json({ success: true, message: "Enrollment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};