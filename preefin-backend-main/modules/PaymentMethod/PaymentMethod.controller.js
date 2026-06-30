const PaymentMethod = require("./PaymentMethod.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllPaymentMethods = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["method", "description"]) };
 
    const result = await paginate(PaymentMethod, filter, req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPaymentMethodById = async (req, res) => {
  try {
    const data = await PaymentMethod.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Payment method not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createPaymentMethod = async (req, res) => {
  try {
    const data = await PaymentMethod.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updatePaymentMethod = async (req, res) => {
  try {
    const data = await PaymentMethod.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Payment method not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deletePaymentMethod = async (req, res) => {
  try {
    const data = await PaymentMethod.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Payment method not found" });
    res.status(200).json({ success: true, message: "Payment method deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};