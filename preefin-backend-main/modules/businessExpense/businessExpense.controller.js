const BusinessExpense = require("./businessExpense.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllBusinessExpenses = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["expenseType", "description"]) };
 
    const result = await paginate(BusinessExpense, filter, req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBusinessExpenseById = async (req, res) => {
  try {
    const data = await BusinessExpense.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Business expense not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createBusinessExpense = async (req, res) => {
  try {
    const data = await BusinessExpense.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateBusinessExpense = async (req, res) => {
  try {
    const data = await BusinessExpense.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Business expense not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteBusinessExpense = async (req, res) => {
  try {
    const data = await BusinessExpense.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Business expense not found" });
    res.status(200).json({ success: true, message: "Business expense deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};