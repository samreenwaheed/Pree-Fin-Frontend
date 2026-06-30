const PDFDocument = require("pdfkit");
const ExcelJS     = require("exceljs");
const financeService = require("../finance/finance.service");

const Order      = require("../orders/order.model");
const Employee   = require("../employees/employee.model");
const Expense    = require("../expenses/expenses.model");
const Enrollment = require("../Enrollment/Enrollment.model");
const Student    = require("../Student/Student.model");
const Investor   = require("../Investor/Investor.model");
const Lender     = require("../Lender/Lender.model");
const Vendor     = require("../vendors/vendor.model");

// ── 1. PROFIT REPORT DATA ──────────────────────────────────────────────────
exports.getProfitReportData = async () => {
  const summary = await financeService.getBusinessSummary();
  const orders  = await Order.find().sort({ date: 1 });

  return {
    summary,
    orders: orders.map((o) => ({
      orderId:   o.orderId,
      orderName: o.orderName,
      date:      o.date,
      revenue:   o.revenue,
      discount:  o.discount,
      expense:   o.expense,
      profit:    o.profit,
      status:    o.status,
    })),
  };
};

// ── 2. PAYROLL REPORT DATA ─────────────────────────────────────────────────
exports.getPayrollReportData = async () => {
  const employees = await Employee.find().sort({ employeeName: 1 });
  const totalPayroll = employees.reduce((sum, e) => sum + (e.payroll || 0), 0);

  return {
    totalPayroll,
    totalEmployees: employees.length,
    activeEmployees: employees.filter((e) => e.status === "Active").length,
    employees: employees.map((e) => ({
      employeeName:  e.employeeName,
      roleType:      e.roleType,
      payroll:       e.payroll,
      paymentMethod: e.paymentMethod,
      status:        e.status,
    })),
  };
};

// ── 3. CUSTOMER PROFITABILITY REPORT DATA ──────────────────────────────────
exports.getCustomerProfitabilityData = async () => {
  const data = await financeService.getCustomerProfitability();
  return { customers: data };
};

// ── 4. EXPENSE REPORT DATA ──────────────────────────────────────────────────
exports.getExpenseReportData = async () => {
  const expenses = await Expense.find().sort({ date: 1 });
  const totalExpense = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);

  // group by category for a quick breakdown
  const byCategory = {};
  expenses.forEach((e) => {
    const cat = e.category || "Uncategorized";
    byCategory[cat] = (byCategory[cat] || 0) + (e.amount || 0);
  });

  return {
    totalExpense,
    totalRecords: expenses.length,
    byCategory,
    expenses: expenses.map((e) => ({
      date:          e.date,
      category:      e.category,
      vendorName:    e.vendorName,
      orderName:     e.orderName,
      amount:        e.amount,
      settlement:    e.settlement,
      paymentMethod: e.paymentMethod,
    })),
  };
};

// ── 5. STUDENT FEE REPORT DATA ───────────────────────────────────────────────
exports.getStudentFeeReportData = async () => {
  const enrollments = await Enrollment.find().sort({ enrollmentDate: 1 });
  const students     = await Student.find();

  const studentMap = {};
  students.forEach((s) => (studentMap[s.studentId] = s.studentName));

  const totalAgreedFee    = enrollments.reduce((s, e) => s + (e.agreedFee || 0), 0);
  const totalFinalFee     = enrollments.reduce((s, e) => s + (e.finalFee  || 0), 0);
  const totalPaidFee      = enrollments.reduce((s, e) => s + (e.paidFee   || 0), 0);
  const totalRemainingFee = enrollments.reduce((s, e) => s + (e.remainingFee || 0), 0);

  return {
    totalAgreedFee,
    totalFinalFee,
    totalPaidFee,
    totalRemainingFee,
    totalEnrollments: enrollments.length,
    fullyPaid: enrollments.filter((e) => e.paymentStatus === "Paid").length,
    unpaid:    enrollments.filter((e) => e.paymentStatus === "Unpaid").length,
    enrollments: enrollments.map((e) => ({
      enrollmentId:  e.enrollmentId,
      studentName:   studentMap[e.studentId] || e.studentId,
      agreedFee:     e.agreedFee,
      discount:      e.discount,
      finalFee:      e.finalFee,
      paidFee:       e.paidFee,
      remainingFee:  e.remainingFee,
      paymentStatus: e.paymentStatus,
    })),
  };
};

// ── 6. CHARITY REPORT DATA ───────────────────────────────────────────────────
// Charity = a % of net profit, applied per business charityPercentage (from plan doc)
exports.getCharityReportData = async (charityPercentage = 2.5) => {
  const summary = await financeService.getBusinessSummary();
  const charityDue = (summary.netProfit * charityPercentage) / 100;

  return {
    netProfit: summary.netProfit,
    charityPercentage,
    charityDue: Math.round(charityDue * 100) / 100,
    totalRevenue: summary.totalRevenue,
    totalExpense: summary.totalExpense,
    note: "Charity calculated as a percentage of net profit. Adjust charityPercentage as needed.",
  };
};

// ── 7. RECEIVABLE REPORT DATA ────────────────────────────────────────────────
// Money owed TO the business (pending order revenue)
exports.getReceivableReportData = async () => {
  const pendingOrders = await Order.find({ status: "Pending" }).sort({ date: 1 });
  const totalReceivable = pendingOrders.reduce((sum, o) => sum + (o.revenue || 0), 0);

  return {
    totalReceivable,
    totalPendingOrders: pendingOrders.length,
    orders: pendingOrders.map((o) => ({
      orderId:      o.orderId,
      orderName:    o.orderName,
      customerName: o.customerName,
      date:         o.date,
      revenue:      o.revenue,
      status:       o.status,
    })),
  };
};

// ── 8. PAYABLE REPORT DATA ───────────────────────────────────────────────────
// Money the business owes (vendors, investors, lenders)
exports.getPayableReportData = async () => {
  const vendors   = await Vendor.find();
  const investors = await Investor.find({ status: "Active" });
  const lenders   = await Lender.find({ status: { $in: ["Active", "Pending"] } });

  const vendorPayable   = vendors.reduce((s, v) => s + (v.remainingBalance   || 0), 0);
  const investorPayable = investors.reduce((s, i) => s + (i.remainingPayable || 0), 0);
  const lenderPayable   = lenders.reduce((s, l) => s + (l.remainingAmount    || 0), 0);
  const totalPayable    = vendorPayable + investorPayable + lenderPayable;

  return {
    totalPayable,
    vendorPayable,
    investorPayable,
    lenderPayable,
    breakdown: {
      vendors:   vendors.map((v) => ({ name: v.vendorName,   remaining: v.remainingBalance   })),
      investors: investors.map((i) => ({ name: i.investorName, remaining: i.remainingPayable })),
      lenders:   lenders.map((l) => ({ name: l.lenderName,   remaining: l.remainingAmount    })),
    },
  };
};

// ── PDF GENERATOR (generic table-style report) ─────────────────────────────
exports.generatePDF = (res, title, columns, rows, summaryLines = []) => {
  const doc = new PDFDocument({ margin: 40, size: "A4" });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${title.replace(/\s+/g, "_")}.pdf"`);
  doc.pipe(res);

  doc.fontSize(18).font("Helvetica-Bold").text(title, { align: "center" });
  doc.moveDown(0.5);
  doc.fontSize(10).font("Helvetica").fillColor("gray")
     .text(`Generated on ${new Date().toLocaleDateString()}`, { align: "center" });
  doc.fillColor("black");
  doc.moveDown(1);

  if (summaryLines.length) {
    doc.fontSize(11).font("Helvetica-Bold").text("Summary");
    doc.font("Helvetica").fontSize(10);
    summaryLines.forEach((line) => doc.text(line));
    doc.moveDown(1);
  }

  const startX = doc.x;
  let y = doc.y;
  const colWidth = (doc.page.width - doc.page.margins.left - doc.page.margins.right) / columns.length;

  doc.font("Helvetica-Bold").fontSize(9);
  columns.forEach((col, i) => {
    doc.text(col, startX + i * colWidth, y, { width: colWidth, align: "left" });
  });
  y += 18;
  doc.moveTo(startX, y).lineTo(doc.page.width - doc.page.margins.right, y).strokeColor("#cccccc").stroke();
  y += 6;

  doc.font("Helvetica").fontSize(9);
  rows.forEach((row) => {
    if (y > doc.page.height - doc.page.margins.bottom - 30) {
      doc.addPage();
      y = doc.page.margins.top;
    }
    row.forEach((cell, i) => {
      doc.text(String(cell ?? ""), startX + i * colWidth, y, { width: colWidth, align: "left" });
    });
    y += 16;
  });

  doc.end();
};

// ── EXCEL GENERATOR (generic table-style report) ────────────────────────────
exports.generateExcel = async (res, title, columns, rows) => {
  const workbook  = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(title.substring(0, 31));

  worksheet.addRow(columns);
  worksheet.getRow(1).font  = { bold: true };
  worksheet.getRow(1).fill  = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE0E0E0" } };

  rows.forEach((row) => worksheet.addRow(row));

  columns.forEach((col, i) => {
    worksheet.getColumn(i + 1).width = Math.max(15, String(col).length + 5);
  });

  res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.setHeader("Content-Disposition", `attachment; filename="${title.replace(/\s+/g, "_")}.xlsx"`);

  await workbook.xlsx.write(res);
  res.end();
};

// ── CSV GENERATOR (generic table-style report) ──────────────────────────────
exports.generateCSV = (res, title, columns, rows) => {
  const escapeCsv = (val) => {
    const str = String(val ?? "");
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines = [columns.map(escapeCsv).join(",")];
  rows.forEach((row) => lines.push(row.map(escapeCsv).join(",")));
  const csv = lines.join("\n");

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", `attachment; filename="${title.replace(/\s+/g, "_")}.csv"`);
  res.status(200).send(csv);
};