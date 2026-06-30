const Course = require("./Course.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllCourses = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["courseId", "courseName", "category"]) };
    if (req.query.status) filter.status = req.query.status;
 
    const result = await paginate(Course, filter, req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const data = await Course.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Course not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createCourse = async (req, res) => {
  try {
    const data = await Course.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const data = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Course not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const data = await Course.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Course not found" });
    res.status(200).json({ success: true, message: "Course deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};