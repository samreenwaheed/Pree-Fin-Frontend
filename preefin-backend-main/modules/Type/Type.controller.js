const Type = require("./Type.model");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllTypes = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["typeName", "description"]) };
    if (req.query.status) filter.status = req.query.status;
 
    const result = await paginate(Type, filter, req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTypeById = async (req, res) => {
  try {
    const data = await Type.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Type not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createType = async (req, res) => {
  try {
    const data = await Type.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateType = async (req, res) => {
  try {
    const data = await Type.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Type not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteType = async (req, res) => {
  try {
    const data = await Type.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Type not found" });
    res.status(200).json({ success: true, message: "Type deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};