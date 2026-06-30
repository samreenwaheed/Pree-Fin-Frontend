const FamilyExpense = require("./FamilyExpense.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllFamilyExpenses = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["familyMemberName", "notes"]) };
 
    const result = await paginate(FamilyExpense, filter, req.query, "date");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getFamilyExpenseById = async (req, res) => {
  try {
    const data = await FamilyExpense.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Family expense not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createFamilyExpense = async (req, res) => {
  try {
    const data = await FamilyExpense.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateFamilyExpense = async (req, res) => {
  try {
    const data = await FamilyExpense.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Family expense not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteFamilyExpense = async (req, res) => {
  try {
    const data = await FamilyExpense.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Family expense not found" });
    res.status(200).json({ success: true, message: "Family expense deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};