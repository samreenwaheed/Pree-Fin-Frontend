const Expenses = require("./expenses.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllExpenses = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["vendorName", "orderName", "category"]) };
    if (req.query.category) filter.category = req.query.category;
 
    const result = await paginate(Expenses, filter, req.query, "date");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getExpensesById = async (req, res) => {
  try {
    const data = await Expenses.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Expenses not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createExpenses = async (req, res) => {
  try {
    const data = await Expenses.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateExpenses = async (req, res) => {
  try {
    const data = await Expenses.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Expenses not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteExpenses = async (req, res) => {
  try {
    const data = await Expenses.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Expenses not found" });
    res.status(200).json({ success: true, message: "Expenses deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};