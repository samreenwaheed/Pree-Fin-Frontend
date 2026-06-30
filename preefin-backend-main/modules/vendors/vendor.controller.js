const Vendor = require("./vendor.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllVendors = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["vendorName", "serviceType", "contact"]) };
 
    const result = await paginate(Vendor, filter, req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getVendorById = async (req, res) => {
  try {
    const data = await Vendor.findById(req.params.id);
    if (!data)
      return res.status(404).json({ success: false, message: "Vendor not found" });

    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createVendor = async (req, res) => {
  try {
    const data = await Vendor.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateVendor = async (req, res) => {
  try {
    const data = await Vendor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!data)
      return res.status(404).json({ success: false, message: "Vendor not found" });

    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteVendor = async (req, res) => {
  try {
    const data = await Vendor.findByIdAndDelete(req.params.id);

    if (!data)
      return res.status(404).json({ success: false, message: "Vendor not found" });

    res.status(200).json({ success: true, message: "Vendor deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};