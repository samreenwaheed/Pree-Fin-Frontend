const PersonalExpense = require("./PersonalExpense.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllPersonalExpenses = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["expenseType", "description"]) };
 
    const result = await paginate(PersonalExpense, filter, req.query, "date");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPersonalExpenseById = async (req, res) => {
  try {
    const data = await PersonalExpense.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Personal expense not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createPersonalExpense = async (req, res) => {
  try {
    const data = await PersonalExpense.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updatePersonalExpense = async (req, res) => {
  try {
    const data = await PersonalExpense.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Personal expense not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deletePersonalExpense = async (req, res) => {
  try {
    const data = await PersonalExpense.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Personal expense not found" });
    res.status(200).json({ success: true, message: "Personal expense deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};