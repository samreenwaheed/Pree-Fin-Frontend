const AuditLog = require("../modules/audit/auditlog.model");

// ── Usage: call this inside any controller after a successful action ───────
// Example: await logAudit(req, "CREATE", "Customer", newCustomer._id, null, newCustomer);
const logAudit = async (req, action, moduleName, recordId, oldValue = null, newValue = null) => {
  try {
    await AuditLog.create({
      userId:    req.user?.userId || null,
      userName:  req.user?.name || req.user?.email || "Unknown",
      action,
      module:    moduleName,
      recordId:  recordId ? String(recordId) : undefined,
      oldValue,
      newValue,
      ipAddress: req.ip || req.connection?.remoteAddress,
    });
  } catch (err) {
    // Never let audit logging break the main request
    console.error("Audit log failed:", err.message);
  }
};

// ── Optional auto-logging middleware for simple CRUD routes ─────────────────
// Attach AFTER the route handler responds successfully, via res.on("finish")
const auditMiddleware = (moduleName) => {
  return (req, res, next) => {
    res.on("finish", async () => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        let action = null;
        if (req.method === "POST")   action = "CREATE";
        if (req.method === "PUT")    action = "UPDATE";
        if (req.method === "DELETE") action = "DELETE";

        if (action) {
          await logAudit(req, action, moduleName, req.params.id || null, null, req.body || null);
        }
      }
    });
    next();
  };
};

module.exports = { logAudit, auditMiddleware };