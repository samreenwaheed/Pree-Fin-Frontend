const OwnerIncome = require("./OwnerIncome.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllOwnerIncomes = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["incomeId", "incomeType", "sourceName"]) };
 
    const result = await paginate(OwnerIncome, filter, req.query, "date");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getOwnerIncomeById = async (req, res) => {
  try {
    const data = await OwnerIncome.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Owner income not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createOwnerIncome = async (req, res) => {
  try {
    const data = await OwnerIncome.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateOwnerIncome = async (req, res) => {
  try {
    const data = await OwnerIncome.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Owner income not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteOwnerIncome = async (req, res) => {
  try {
    const data = await OwnerIncome.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Owner income not found" });
    res.status(200).json({ success: true, message: "Owner income deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};