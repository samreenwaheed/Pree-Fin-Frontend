const Shipment = require("./shipment.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllShipments = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["orderId", "vendorName"]) };
    if (req.query.status) filter.status = req.query.status;
 
    const result = await paginate(Shipment, filter, req.query, "shipmentDate");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getShipmentById = async (req, res) => {
  try {
    const data = await Shipment.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Shipment not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createShipment = async (req, res) => {
  try {
    const data = await Shipment.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateShipment = async (req, res) => {
  try {
    const data = await Shipment.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Shipment not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteShipment = async (req, res) => {
  try {
    const data = await Shipment.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Shipment not found" });
    res.status(200).json({ success: true, message: "Shipment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};