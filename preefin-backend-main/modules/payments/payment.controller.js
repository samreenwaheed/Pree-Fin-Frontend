const Payment = require("./payment.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllPayments = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["vendorName", "orderName", "note"]) };
    if (req.query.paymentMethod) filter.paymentMethod = req.query.paymentMethod;
 
    const result = await paginate(Payment, filter, req.query, "date");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPaymentById = async (req, res) => {
  try {
    const data = await Payment.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Payment not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createPayment = async (req, res) => {
  try {
    const data = await Payment.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updatePayment = async (req, res) => {
  try {
    const data = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Payment not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const data = await Payment.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Payment not found" });
    res.status(200).json({ success: true, message: "Payment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};