const AuditLog = require("./auditlog.model");

// GET /api/audit?module=Customer&action=DELETE&limit=50
exports.getAuditLogs = async (req, res) => {
  try {
    const filter = {};
    if (req.query.module) filter.module = req.query.module;
    if (req.query.action) filter.action = req.query.action;
    if (req.query.userId) filter.userId = req.query.userId;

    const limit = req.query.limit ? parseInt(req.query.limit) : 100;

    const logs = await AuditLog.find(filter).sort({ timestamp: -1 }).limit(limit);
    res.status(200).json({ success: true, count: logs.length, data: logs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/audit/:id
exports.getAuditLogById = async (req, res) => {
  try {
    const log = await AuditLog.findById(req.params.id);
    if (!log) return res.status(404).json({ success: false, message: "Audit log not found" });
    res.status(200).json({ success: true, data: log });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};