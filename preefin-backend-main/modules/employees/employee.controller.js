const Employee = require("./employee.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllEmployees = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["employeeName", "roleType", "contact"]) };
    if (req.query.status) filter.status = req.query.status;
 
    const result = await paginate(Employee, filter, req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const data = await Employee.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Employee not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const data = await Employee.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const data = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Employee not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const data = await Employee.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Employee not found" });
    res.status(200).json({ success: true, message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};