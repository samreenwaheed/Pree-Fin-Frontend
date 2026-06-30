const Order            = require("../orders/order.model");
const Expense          = require("../expenses/expenses.model");
const Payment          = require("../payments/payment.model");
const Employee         = require("../employees/employee.model");
const Customer         = require("../customers/customer.model");

// ════════════════════════════════════════════════════════════════════════════
// GRAPH APIs (per plan section 15)
// ════════════════════════════════════════════════════════════════════════════

// ── 1. Monthly Revenue Graph ────────────────────────────────────────────────
exports.getMonthlyRevenueGraph = async () => {
  const result = await Order.aggregate([
    {
      $group: {
        _id: { year: { $year: "$date" }, month: { $month: "$date" } },
        totalRevenue: { $sum: "$revenue" },
        totalProfit:  { $sum: "$profit" },
        totalExpense: { $sum: "$expense" },
        orderCount:   { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  return {
    labels: result.map((r) => `${monthNames[r._id.month - 1]} ${r._id.year}`),
    series: [
      { name: "Revenue", data: result.map((r) => r.totalRevenue) },
      { name: "Profit",  data: result.map((r) => r.totalProfit)  },
      { name: "Expense", data: result.map((r) => r.totalExpense) },
    ],
    raw: result.map((r) => ({
      month:        `${monthNames[r._id.month - 1]} ${r._id.year}`,
      totalRevenue: r.totalRevenue,
      totalProfit:  r.totalProfit,
      totalExpense: r.totalExpense,
      orderCount:   r.orderCount,
    })),
  };
};

// ── 2. Expense Chart (monthly expense trend) ───────────────────────────────
exports.getExpenseChart = async () => {
  const result = await Expense.aggregate([
    {
      $group: {
        _id: { year: { $year: "$date" }, month: { $month: "$date" } },
        totalAmount: { $sum: "$amount" },
        count:       { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  return {
    labels: result.map((r) => `${monthNames[r._id.month - 1]} ${r._id.year}`),
    series: [{ name: "Expenses", data: result.map((r) => r.totalAmount) }],
    raw: result.map((r) => ({
      month:  `${monthNames[r._id.month - 1]} ${r._id.year}`,
      amount: r.totalAmount,
      count:  r.count,
    })),
  };
};

// ── 3. Profit Analytics (monthly net profit trend) ──────────────────────────
exports.getProfitAnalytics = async () => {
  const result = await Order.aggregate([
    {
      $group: {
        _id: { year: { $year: "$date" }, month: { $month: "$date" } },
        totalProfit: { $sum: "$profit" },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  let cumulative = 0;

  const raw = result.map((r) => {
    cumulative += r.totalProfit;
    return {
      month:           `${monthNames[r._id.month - 1]} ${r._id.year}`,
      monthlyProfit:   r.totalProfit,
      cumulativeProfit: cumulative,
    };
  });

  return {
    labels: raw.map((r) => r.month),
    series: [
      { name: "Monthly Profit",    data: raw.map((r) => r.monthlyProfit)    },
      { name: "Cumulative Profit", data: raw.map((r) => r.cumulativeProfit) },
    ],
    raw,
  };
};

// ── 4. Payroll Analytics (payroll by role) ──────────────────────────────────
exports.getPayrollAnalytics = async () => {
  const employees = await Employee.find();

  const byRole = {};
  employees.forEach((e) => {
    const role = e.roleType || "Unspecified";
    byRole[role] = (byRole[role] || 0) + (e.payroll || 0);
  });

  return {
    labels: Object.keys(byRole),
    series: [{ name: "Payroll by Role", data: Object.values(byRole) }],
    totalPayroll: employees.reduce((s, e) => s + (e.payroll || 0), 0),
    employeeCount: employees.length,
  };
};

// ── 5. Customer Analytics (revenue by customer, top N) ──────────────────────
exports.getCustomerAnalytics = async (limit = 10) => {
  const result = await Order.aggregate([
    {
      $group: {
        _id:          "$customerName",
        totalRevenue: { $sum: "$revenue" },
        totalProfit:  { $sum: "$profit" },
        orderCount:   { $sum: 1 },
      },
    },
    { $sort: { totalRevenue: -1 } },
    { $limit: limit },
  ]);

  return {
    labels: result.map((r) => r._id),
    series: [
      { name: "Revenue", data: result.map((r) => r.totalRevenue) },
      { name: "Profit",  data: result.map((r) => r.totalProfit)  },
    ],
    raw: result.map((r) => ({
      customerName: r._id,
      totalRevenue: r.totalRevenue,
      totalProfit:  r.totalProfit,
      orderCount:   r.orderCount,
    })),
  };
};

// ════════════════════════════════════════════════════════════════════════════
// DONUT CHART APIs (per plan section 15)
// ════════════════════════════════════════════════════════════════════════════

// ── 1. Expense Categories Donut ─────────────────────────────────────────────
exports.getExpenseCategoriesDonut = async () => {
  const expenses = await Expense.find();

  const byCategory = {};
  expenses.forEach((e) => {
    const cat = e.category || "Uncategorized";
    byCategory[cat] = (byCategory[cat] || 0) + (e.amount || 0);
  });

  const total = Object.values(byCategory).reduce((s, v) => s + v, 0);

  const segments = Object.entries(byCategory).map(([category, amount]) => ({
    label:      category,
    value:      amount,
    percentage: total ? Math.round((amount / total) * 1000) / 10 : 0,
  }));

  return { total, segments };
};

// ── 2. Payment Methods Donut ────────────────────────────────────────────────
exports.getPaymentMethodsDonut = async () => {
  const payments = await Payment.find();
  const expenses = await Expense.find();

  const byMethod = {};

  payments.forEach((p) => {
    const method = p.paymentMethod || "Unspecified";
    byMethod[method] = (byMethod[method] || 0) + (p.amount || 0);
  });

  expenses.forEach((e) => {
    const method = e.paymentMethod || "Unspecified";
    byMethod[method] = (byMethod[method] || 0) + (e.amount || 0);
  });

  const total = Object.values(byMethod).reduce((s, v) => s + v, 0);

  const segments = Object.entries(byMethod).map(([method, amount]) => ({
    label:      method,
    value:      amount,
    percentage: total ? Math.round((amount / total) * 1000) / 10 : 0,
  }));

  return { total, segments };
};

// ── 3. Business-wise Revenue Donut ───────────────────────────────────────────
// NOTE: current schema is single-business (no businessId field on Order yet).
// This groups by customer's companyName as the closest available dimension
// until a true multi-business field exists, per plan section 6 (businessId).
exports.getBusinessWiseRevenueDonut = async () => {
  const orders    = await Order.find();
  const customers = await Customer.find();

  const companyMap = {};
  customers.forEach((c) => (companyMap[c.customerName] = c.companyName));

  const byCompany = {};
  orders.forEach((o) => {
    const company = companyMap[o.customerName] || o.customerName || "Unknown";
    byCompany[company] = (byCompany[company] || 0) + (o.revenue || 0);
  });

  const total = Object.values(byCompany).reduce((s, v) => s + v, 0);

  const segments = Object.entries(byCompany).map(([company, revenue]) => ({
    label:      company,
    value:      revenue,
    percentage: total ? Math.round((revenue / total) * 1000) / 10 : 0,
  }));

  return { total, segments };
};

// ════════════════════════════════════════════════════════════════════════════
// CARDS API (per plan section 15) — reuses finance.service for accuracy
// ════════════════════════════════════════════════════════════════════════════
exports.getDashboardCards = async () => {
  const financeService = require("../finance/finance.service");
  const summary = await financeService.getBusinessSummary();

  return {
    totalRevenue:       summary.totalRevenue,
    totalExpenses:      summary.totalExpense,
    netProfit:          summary.netProfit,
    pendingReceivables: summary.pendingReceivables,
    pendingPayables:    summary.pendingPayables,
  };
};