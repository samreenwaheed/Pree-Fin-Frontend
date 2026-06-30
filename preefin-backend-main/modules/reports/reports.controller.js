const service = require("./reports.service");

// ── PROFIT REPORT ───────────────────────────────────────────────────────────
exports.getProfitReportJSON = async (req, res) => {
  try {
    const data = await service.getProfitReportData();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getProfitReportPDF = async (req, res) => {
  try {
    const data = await service.getProfitReportData();
    const columns = ["Order ID", "Order Name", "Date", "Revenue", "Discount", "Expense", "Profit", "Status"];
    const rows = data.orders.map((o) => [
      o.orderId, o.orderName, new Date(o.date).toLocaleDateString(),
      o.revenue, o.discount, o.expense, o.profit, o.status,
    ]);
    const summaryLines = [
      `Total Revenue: Rs ${data.summary.totalRevenue}`,
      `Total Expense: Rs ${data.summary.totalExpense}`,
      `Net Profit: Rs ${data.summary.netProfit}`,
      `Total Orders: ${data.summary.totalOrders}`,
    ];
    service.generatePDF(res, "Business Profit Report", columns, rows, summaryLines);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getProfitReportExcel = async (req, res) => {
  try {
    const data = await service.getProfitReportData();
    const columns = ["Order ID", "Order Name", "Date", "Revenue", "Discount", "Expense", "Profit", "Status"];
    const rows = data.orders.map((o) => [
      o.orderId, o.orderName, new Date(o.date).toLocaleDateString(),
      o.revenue, o.discount, o.expense, o.profit, o.status,
    ]);
    await service.generateExcel(res, "Business Profit Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getProfitReportCSV = async (req, res) => {
  try {
    const data = await service.getProfitReportData();
    const columns = ["Order ID", "Order Name", "Date", "Revenue", "Discount", "Expense", "Profit", "Status"];
    const rows = data.orders.map((o) => [
      o.orderId, o.orderName, new Date(o.date).toLocaleDateString(),
      o.revenue, o.discount, o.expense, o.profit, o.status,
    ]);
    service.generateCSV(res, "Business Profit Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PAYROLL REPORT ──────────────────────────────────────────────────────────
exports.getPayrollReportJSON = async (req, res) => {
  try {
    const data = await service.getPayrollReportData();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPayrollReportPDF = async (req, res) => {
  try {
    const data = await service.getPayrollReportData();
    const columns = ["Employee Name", "Role", "Payroll", "Payment Method", "Status"];
    const rows = data.employees.map((e) => [e.employeeName, e.roleType, e.payroll, e.paymentMethod, e.status]);
    const summaryLines = [
      `Total Payroll: Rs ${data.totalPayroll}`,
      `Total Employees: ${data.totalEmployees}`,
      `Active Employees: ${data.activeEmployees}`,
    ];
    service.generatePDF(res, "Payroll Report", columns, rows, summaryLines);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPayrollReportExcel = async (req, res) => {
  try {
    const data = await service.getPayrollReportData();
    const columns = ["Employee Name", "Role", "Payroll", "Payment Method", "Status"];
    const rows = data.employees.map((e) => [e.employeeName, e.roleType, e.payroll, e.paymentMethod, e.status]);
    await service.generateExcel(res, "Payroll Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPayrollReportCSV = async (req, res) => {
  try {
    const data = await service.getPayrollReportData();
    const columns = ["Employee Name", "Role", "Payroll", "Payment Method", "Status"];
    const rows = data.employees.map((e) => [e.employeeName, e.roleType, e.payroll, e.paymentMethod, e.status]);
    service.generateCSV(res, "Payroll Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── CUSTOMER PROFITABILITY REPORT ───────────────────────────────────────────
exports.getCustomerProfitabilityJSON = async (req, res) => {
  try {
    const data = await service.getCustomerProfitabilityData();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCustomerProfitabilityPDF = async (req, res) => {
  try {
    const data = await service.getCustomerProfitabilityData();
    const columns = ["Customer Name", "Total Orders", "Total Revenue", "Total Expense", "Total Profit"];
    const rows = data.customers.map((c) => [c.customerName, c.totalOrders, c.totalRevenue, c.totalExpense, c.totalProfit]);
    service.generatePDF(res, "Customer Profitability Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCustomerProfitabilityExcel = async (req, res) => {
  try {
    const data = await service.getCustomerProfitabilityData();
    const columns = ["Customer Name", "Total Orders", "Total Revenue", "Total Expense", "Total Profit"];
    const rows = data.customers.map((c) => [c.customerName, c.totalOrders, c.totalRevenue, c.totalExpense, c.totalProfit]);
    await service.generateExcel(res, "Customer Profitability Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCustomerProfitabilityCSV = async (req, res) => {
  try {
    const data = await service.getCustomerProfitabilityData();
    const columns = ["Customer Name", "Total Orders", "Total Revenue", "Total Expense", "Total Profit"];
    const rows = data.customers.map((c) => [c.customerName, c.totalOrders, c.totalRevenue, c.totalExpense, c.totalProfit]);
    service.generateCSV(res, "Customer Profitability Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── EXPENSE REPORT ───────────────────────────────────────────────────────────
exports.getExpenseReportJSON = async (req, res) => {
  try {
    const data = await service.getExpenseReportData();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getExpenseReportPDF = async (req, res) => {
  try {
    const data = await service.getExpenseReportData();
    const columns = ["Date", "Category", "Vendor", "Order", "Amount", "Settlement", "Payment Method"];
    const rows = data.expenses.map((e) => [
      new Date(e.date).toLocaleDateString(), e.category, e.vendorName, e.orderName, e.amount, e.settlement, e.paymentMethod,
    ]);
    const summaryLines = [`Total Expense: Rs ${data.totalExpense}`, `Total Records: ${data.totalRecords}`];
    service.generatePDF(res, "Expense Report", columns, rows, summaryLines);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getExpenseReportExcel = async (req, res) => {
  try {
    const data = await service.getExpenseReportData();
    const columns = ["Date", "Category", "Vendor", "Order", "Amount", "Settlement", "Payment Method"];
    const rows = data.expenses.map((e) => [
      new Date(e.date).toLocaleDateString(), e.category, e.vendorName, e.orderName, e.amount, e.settlement, e.paymentMethod,
    ]);
    await service.generateExcel(res, "Expense Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getExpenseReportCSV = async (req, res) => {
  try {
    const data = await service.getExpenseReportData();
    const columns = ["Date", "Category", "Vendor", "Order", "Amount", "Settlement", "Payment Method"];
    const rows = data.expenses.map((e) => [
      new Date(e.date).toLocaleDateString(), e.category, e.vendorName, e.orderName, e.amount, e.settlement, e.paymentMethod,
    ]);
    service.generateCSV(res, "Expense Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── STUDENT FEE REPORT ────────────────────────────────────────────────────────
exports.getStudentFeeReportJSON = async (req, res) => {
  try {
    const data = await service.getStudentFeeReportData();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getStudentFeeReportPDF = async (req, res) => {
  try {
    const data = await service.getStudentFeeReportData();
    const columns = ["Enrollment ID", "Student Name", "Agreed Fee", "Discount", "Final Fee", "Paid Fee", "Remaining", "Status"];
    const rows = data.enrollments.map((e) => [
      e.enrollmentId, e.studentName, e.agreedFee, e.discount, e.finalFee, e.paidFee, e.remainingFee, e.paymentStatus,
    ]);
    const summaryLines = [
      `Total Final Fee: Rs ${data.totalFinalFee}`,
      `Total Paid: Rs ${data.totalPaidFee}`,
      `Total Remaining: Rs ${data.totalRemainingFee}`,
      `Total Enrollments: ${data.totalEnrollments}`,
    ];
    service.generatePDF(res, "Student Fee Report", columns, rows, summaryLines);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getStudentFeeReportExcel = async (req, res) => {
  try {
    const data = await service.getStudentFeeReportData();
    const columns = ["Enrollment ID", "Student Name", "Agreed Fee", "Discount", "Final Fee", "Paid Fee", "Remaining", "Status"];
    const rows = data.enrollments.map((e) => [
      e.enrollmentId, e.studentName, e.agreedFee, e.discount, e.finalFee, e.paidFee, e.remainingFee, e.paymentStatus,
    ]);
    await service.generateExcel(res, "Student Fee Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getStudentFeeReportCSV = async (req, res) => {
  try {
    const data = await service.getStudentFeeReportData();
    const columns = ["Enrollment ID", "Student Name", "Agreed Fee", "Discount", "Final Fee", "Paid Fee", "Remaining", "Status"];
    const rows = data.enrollments.map((e) => [
      e.enrollmentId, e.studentName, e.agreedFee, e.discount, e.finalFee, e.paidFee, e.remainingFee, e.paymentStatus,
    ]);
    service.generateCSV(res, "Student Fee Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── CHARITY REPORT ────────────────────────────────────────────────────────────
exports.getCharityReportJSON = async (req, res) => {
  try {
    const pct = req.query.percentage ? parseFloat(req.query.percentage) : 2.5;
    const data = await service.getCharityReportData(pct);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCharityReportPDF = async (req, res) => {
  try {
    const pct = req.query.percentage ? parseFloat(req.query.percentage) : 2.5;
    const data = await service.getCharityReportData(pct);
    const columns = ["Metric", "Value"];
    const rows = [
      ["Total Revenue", `Rs ${data.totalRevenue}`],
      ["Total Expense", `Rs ${data.totalExpense}`],
      ["Net Profit",    `Rs ${data.netProfit}`],
      ["Charity %",     `${data.charityPercentage}%`],
      ["Charity Due",   `Rs ${data.charityDue}`],
    ];
    service.generatePDF(res, "Charity Report", columns, rows, [data.note]);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCharityReportExcel = async (req, res) => {
  try {
    const pct = req.query.percentage ? parseFloat(req.query.percentage) : 2.5;
    const data = await service.getCharityReportData(pct);
    const columns = ["Metric", "Value"];
    const rows = [
      ["Total Revenue", data.totalRevenue],
      ["Total Expense", data.totalExpense],
      ["Net Profit",    data.netProfit],
      ["Charity %",     data.charityPercentage],
      ["Charity Due",   data.charityDue],
    ];
    await service.generateExcel(res, "Charity Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCharityReportCSV = async (req, res) => {
  try {
    const pct = req.query.percentage ? parseFloat(req.query.percentage) : 2.5;
    const data = await service.getCharityReportData(pct);
    const columns = ["Metric", "Value"];
    const rows = [
      ["Total Revenue", data.totalRevenue],
      ["Total Expense", data.totalExpense],
      ["Net Profit",    data.netProfit],
      ["Charity %",     data.charityPercentage],
      ["Charity Due",   data.charityDue],
    ];
    service.generateCSV(res, "Charity Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── RECEIVABLE REPORT ────────────────────────────────────────────────────────
exports.getReceivableReportJSON = async (req, res) => {
  try {
    const data = await service.getReceivableReportData();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getReceivableReportPDF = async (req, res) => {
  try {
    const data = await service.getReceivableReportData();
    const columns = ["Order ID", "Order Name", "Customer", "Date", "Revenue", "Status"];
    const rows = data.orders.map((o) => [
      o.orderId, o.orderName, o.customerName, new Date(o.date).toLocaleDateString(), o.revenue, o.status,
    ]);
    const summaryLines = [
      `Total Receivable: Rs ${data.totalReceivable}`,
      `Pending Orders: ${data.totalPendingOrders}`,
    ];
    service.generatePDF(res, "Receivable Report", columns, rows, summaryLines);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getReceivableReportExcel = async (req, res) => {
  try {
    const data = await service.getReceivableReportData();
    const columns = ["Order ID", "Order Name", "Customer", "Date", "Revenue", "Status"];
    const rows = data.orders.map((o) => [
      o.orderId, o.orderName, o.customerName, new Date(o.date).toLocaleDateString(), o.revenue, o.status,
    ]);
    await service.generateExcel(res, "Receivable Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getReceivableReportCSV = async (req, res) => {
  try {
    const data = await service.getReceivableReportData();
    const columns = ["Order ID", "Order Name", "Customer", "Date", "Revenue", "Status"];
    const rows = data.orders.map((o) => [
      o.orderId, o.orderName, o.customerName, new Date(o.date).toLocaleDateString(), o.revenue, o.status,
    ]);
    service.generateCSV(res, "Receivable Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PAYABLE REPORT ────────────────────────────────────────────────────────────
exports.getPayableReportJSON = async (req, res) => {
  try {
    const data = await service.getPayableReportData();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPayableReportPDF = async (req, res) => {
  try {
    const data = await service.getPayableReportData();
    const columns = ["Type", "Name", "Remaining Payable"];
    const rows = [
      ...data.breakdown.vendors.map((v)   => ["Vendor",   v.name, v.remaining]),
      ...data.breakdown.investors.map((i) => ["Investor", i.name, i.remaining]),
      ...data.breakdown.lenders.map((l)   => ["Lender",   l.name, l.remaining]),
    ];
    const summaryLines = [
      `Total Payable: Rs ${data.totalPayable}`,
      `Vendor Payable: Rs ${data.vendorPayable}`,
      `Investor Payable: Rs ${data.investorPayable}`,
      `Lender Payable: Rs ${data.lenderPayable}`,
    ];
    service.generatePDF(res, "Payable Report", columns, rows, summaryLines);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPayableReportExcel = async (req, res) => {
  try {
    const data = await service.getPayableReportData();
    const columns = ["Type", "Name", "Remaining Payable"];
    const rows = [
      ...data.breakdown.vendors.map((v)   => ["Vendor",   v.name, v.remaining]),
      ...data.breakdown.investors.map((i) => ["Investor", i.name, i.remaining]),
      ...data.breakdown.lenders.map((l)   => ["Lender",   l.name, l.remaining]),
    ];
    await service.generateExcel(res, "Payable Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPayableReportCSV = async (req, res) => {
  try {
    const data = await service.getPayableReportData();
    const columns = ["Type", "Name", "Remaining Payable"];
    const rows = [
      ...data.breakdown.vendors.map((v)   => ["Vendor",   v.name, v.remaining]),
      ...data.breakdown.investors.map((i) => ["Investor", i.name, i.remaining]),
      ...data.breakdown.lenders.map((l)   => ["Lender",   l.name, l.remaining]),
    ];
    service.generateCSV(res, "Payable Report", columns, rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};