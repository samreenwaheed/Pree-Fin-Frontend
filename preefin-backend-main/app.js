const express = require("express");

const app = express();
// ═══════════════════════════════════════════════════════════════════════════
// PASTE THIS BLOCK right after "const app = express();" in your app.js
// Do NOT remove or reorder any of your existing app.use(...) route lines below.
// ═══════════════════════════════════════════════════════════════════════════

const helmet        = require("helmet");
const cors          = require("cors");
const rateLimit     = require("express-rate-limit");


app.use(helmet());                    // secure HTTP headers
app.use(cors());                      // allow cross-origin requests


// General API rate limiter — 200 requests per 15 min per IP
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please try again later." },
});
app.use("/api", apiLimiter);

// Stricter limiter for login/register — brute-force protection
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many login attempts, please try again later." },
});
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

// ═══════════════════════════════════════════════════════════════════════════
// END OF BLOCK — your existing app.use(express.json()) and all routes
// should already be below this point. If express.json() is NOT already
// in your file, add: app.use(express.json());
// ═══════════════════════════════════════════════════════════════════════════

app.use(express.json());

// ── AUTH (public) ──────────────────────────────────────────────────────────
app.use("/api/auth", require("./modules/auth/auth.routes"));

// existing 23 modules
app.use("/api/customers",  require("./modules/customers/customer.routes"));
app.use("/api/orders",     require("./modules/orders/order.routes"));
app.use("/api/employees",  require("./modules/employees/employee.routes"));
app.use("/api/expenses",   require("./modules/expenses/expenses.routes"));
app.use("/api/outflow",    require("./modules/outflow/outflow.routes"));
app.use("/api/payments",   require("./modules/payments/payment.routes"));
app.use("/api/vendors",    require("./modules/vendors/vendor.routes"));
app.use("/api/shipment",        require("./modules/shipment/shipment.routes"));
app.use("/api/businessExpense", require("./modules/businessExpense/businessExpense.routes"));
app.use("/api/PaymentMethod",   require("./modules/PaymentMethod/PaymentMethod.routes"));
app.use("/api/FamilyExpense",   require("./modules/FamilyExpense/FamilyExpense.routes"));
app.use("/api/PersonalExpense", require("./modules/PersonalExpense/PersonalExpense.routes"));
app.use("/api/Inflow",          require("./modules/Inflow/Inflow.routes"));
app.use("/api/Investor",        require("./modules/Investor/Investor.routes"));
app.use("/api/Lender",          require("./modules/Lender/Lender.routes"));
app.use("/api/OwnerIncome",     require("./modules/OwnerIncome/OwnerIncome.routes"));
app.use("/api/Instructor",      require("./modules/Instructor/Instructor.routes"));
app.use("/api/Student",         require("./modules/Student/Student.routes"));
app.use("/api/course",          require("./modules/Course/Course.routes"));
app.use("/api/Enrollment",      require("./modules/Enrollment/Enrollment.routes"));
app.use("/api/types",       require("./modules/Type/Type.routes"));
app.use("/api/settlements", require("./modules/Settlement/Settlement.routes"));
app.use("/api/categories",  require("./modules/Category/Category.routes"));

app.use("/api/finance", require("./modules/finance/finance.routes.js"));

app.use("/api/dashboard", require("./modules/dashboard/dashboard.routes"));
app.use("/api/charts", require("./modules/dashboard/charts.routes"));
app.use("/api/charity", require("./modules/dashboard/charity.routes"));

app.use("/api/reports", require("./modules/reports/reports.routes"));

app.use("/api/audit", require("./modules/audit/auditlog.routes"));



app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "PREEFIN API Running"
  });
});

 // ═══════════════════════════════════════════════════════════════════════════
// PASTE THIS in app.js, right before your 404 handler.
// This gives you a simple endpoint to check if the server + DB are alive —
// useful for load testing (Phase 9) and deployment monitoring (Phase 10).
// ═══════════════════════════════════════════════════════════════════════════


app.get("/api/health", (req, res) => {
  const mongoose = require("mongoose");
  const dbState = mongoose.connection.readyState;
  const dbStatus = dbState === 1 ? "connected" : "disconnected";

  res.status(200).json({
    success: true,
    server: "running",
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
});

// ── 404 HANDLER ────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});
 
// ── GLOBAL ERROR HANDLER ───────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message || "Server error" });
});



module.exports = app;