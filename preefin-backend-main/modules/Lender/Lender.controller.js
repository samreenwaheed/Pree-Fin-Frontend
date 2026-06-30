const Lender = require("./Lender.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllLenders = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["lenderId", "lenderName"]) };
    if (req.query.status) filter.status = req.query.status;
 
    const result = await paginate(Lender, filter, req.query, "date");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getLenderById = async (req, res) => {
  try {
    const data = await Lender.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Lender not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createLender = async (req, res) => {
  try {
    const data = await Lender.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateLender = async (req, res) => {
  try {
    const data = await Lender.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Lender not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteLender = async (req, res) => {
  try {
    const data = await Lender.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Lender not found" });
    res.status(200).json({ success: true, message: "Lender deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};