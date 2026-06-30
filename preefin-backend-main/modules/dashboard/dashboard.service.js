// dashboard.service.js
const mongoose = require("mongoose");

// ── Model imports (match your exact file paths) ──────────────────────────────
const Customer    = require("../customers/customer.model");
const Order       = require("../orders/order.model");
const Employee    = require("../employees/employee.model");
const Expense     = require("../expenses/expenses.model");
const Outflow     = require("../outflow/outflow.model");
const Payment     = require("../payments/payment.model");
const Vendor      = require("../vendors/vendor.model");
const Shipment    = require("../shipment/shipment.model");
const Inflow      = require("../Inflow/Inflow.model");
const Investor    = require("../Investor/Investor.model");
const Lender      = require("../Lender/Lender.model");
const OwnerIncome = require("../OwnerIncome/OwnerIncome.model");
const Instructor  = require("../Instructor/Instructor.model");
const Student     = require("../Student/Student.model");
const Course      = require("../Course/Course.model");
const Enrollment  = require("../Enrollment/Enrollment.model");

// ─────────────────────────────────────────────────────────────────────────────
// 1. MAIN BUSINESS SUMMARY
// GET /api/dashboard/summary
// ─────────────────────────────────────────────────────────────────────────────
exports.getBusinessSummary = async () => {
  const [
    totalCustomers,
    activeCustomers,
    totalOrders,
    pendingOrders,
    completedOrders,
    cancelledOrders,
    totalEmployees,
    activeEmployees,
    totalVendors,
    totalStudents,
    activeStudents,
    totalInstructors,
    totalCourses,
    totalEnrollments,
  ] = await Promise.all([
    Customer.countDocuments(),
    Customer.countDocuments({ status: "Active" }),
    Order.countDocuments(),
    Order.countDocuments({ status: "Pending" }),
    Order.countDocuments({ status: "Completed" }),
    Order.countDocuments({ status: "Cancelled" }),
    Employee.countDocuments(),
    Employee.countDocuments({ status: "Active" }),
    Vendor.countDocuments(),
    Student.countDocuments(),
    Student.countDocuments({ status: "Active" }),
    Instructor.countDocuments(),
    Course.countDocuments(),
    Enrollment.countDocuments(),
  ]);

  // Revenue / Expense / Profit from Orders
  const orderFinance = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: "$revenue" },
        totalDiscount: { $sum: "$discount" },
        totalExpense: { $sum: "$expense" },
        totalProfit: { $sum: "$profit" },
      },
    },
  ]);

  const finance = orderFinance[0] || {
    totalRevenue: 0,
    totalDiscount: 0,
    totalExpense: 0,
    totalProfit: 0,
  };

  // Total Inflow
  const inflowAgg = await Inflow.aggregate([
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  // Total Outflow (Expenses)
  const expenseAgg = await Expense.aggregate([
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  // Total Payments made
  const paymentAgg = await Payment.aggregate([
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  // Investor total invested
  const investorAgg = await Investor.aggregate([
    { $group: { _id: null, total: { $sum: "$investedAmount" } } },
  ]);

  // Lender total loan
  const lenderAgg = await Lender.aggregate([
    { $group: { _id: null, total: { $sum: "$loanAmount" } } },
  ]);

  // Enrollment fee collected
  const enrollmentAgg = await Enrollment.aggregate([
    {
      $group: {
        _id: null,
        totalFee: { $sum: "$agreedFee" },
        totalPaid: { $sum: "$paidFee" },
        totalRemaining: { $sum: "$remainingFee" },
      },
    },
  ]);

  const enrollFin = enrollmentAgg[0] || {
    totalFee: 0,
    totalPaid: 0,
    totalRemaining: 0,
  };

  return {
    counts: {
      customers: { total: totalCustomers, active: activeCustomers },
      orders: {
        total: totalOrders,
        pending: pendingOrders,
        completed: completedOrders,
        cancelled: cancelledOrders,
      },
      employees: { total: totalEmployees, active: activeEmployees },
      vendors: totalVendors,
      students: { total: totalStudents, active: activeStudents },
      instructors: totalInstructors,
      courses: totalCourses,
      enrollments: totalEnrollments,
    },
    finance: {
      totalRevenue: finance.totalRevenue,
      totalDiscount: finance.totalDiscount,
      totalExpense: finance.totalExpense,
      netProfit: finance.totalProfit,
      totalInflow: inflowAgg[0]?.total || 0,
      totalExpensesPaid: expenseAgg[0]?.total || 0,
      totalPaymentsMade: paymentAgg[0]?.total || 0,
      totalInvested: investorAgg[0]?.total || 0,
      totalLoanAmount: lenderAgg[0]?.total || 0,
    },
    academy: {
      totalCourseFee: enrollFin.totalFee,
      totalFeePaid: enrollFin.totalPaid,
      totalFeeRemaining: enrollFin.totalRemaining,
    },
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. FINANCIAL OVERVIEW (Inflow vs Outflow)
// GET /api/dashboard/financial-overview
// ─────────────────────────────────────────────────────────────────────────────
exports.getFinancialOverview = async () => {
  // Inflow by type
  const inflowByType = await Inflow.aggregate([
    { $group: { _id: "$inflowType", total: { $sum: "$amount" }, count: { $sum: 1 } } },
    { $sort: { total: -1 } },
  ]);

  // Expense by category
  const expenseByCategory = await Expense.aggregate([
    { $group: { _id: "$category", total: { $sum: "$amount" }, count: { $sum: 1 } } },
    { $sort: { total: -1 } },
  ]);

  // Expense by payment method
  const expenseByPaymentMethod = await Expense.aggregate([
    { $group: { _id: "$paymentMethod", total: { $sum: "$amount" } } },
    { $sort: { total: -1 } },
  ]);

  // Expense settlement breakdown
  const expenseBySettlement = await Expense.aggregate([
    { $group: { _id: "$settlement", total: { $sum: "$amount" }, count: { $sum: 1 } } },
  ]);

  // Investor summary
  const investorSummary = await Investor.aggregate([
    {
      $group: {
        _id: null,
        totalInvested: { $sum: "$investedAmount" },
        totalReturnDue: { $sum: "$totalReturnDue" },
        totalPaidBack: { $sum: "$totalPaidBack" },
        totalRemaining: { $sum: "$remainingPayable" },
      },
    },
  ]);

  // Lender summary
  const lenderSummary = await Lender.aggregate([
    {
      $group: {
        _id: null,
        totalLoan: { $sum: "$loanAmount" },
        totalReturned: { $sum: "$totalReturned" },
        totalRemaining: { $sum: "$remainingAmount" },
      },
    },
  ]);

  return {
    inflow: {
      byType: inflowByType,
    },
    outflow: {
      byCategory: expenseByCategory,
      byPaymentMethod: expenseByPaymentMethod,
      bySettlement: expenseBySettlement,
    },
    investors: investorSummary[0] || {
      totalInvested: 0,
      totalReturnDue: 0,
      totalPaidBack: 0,
      totalRemaining: 0,
    },
    lenders: lenderSummary[0] || {
      totalLoan: 0,
      totalReturned: 0,
      totalRemaining: 0,
    },
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. MONTHLY REVENUE TREND (last 6 months)
// GET /api/dashboard/monthly-trend
// ─────────────────────────────────────────────────────────────────────────────
exports.getMonthlyTrend = async () => {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0, 0, 0, 0);

  const monthlyOrders = await Order.aggregate([
    { $match: { date: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
        },
        revenue: { $sum: "$revenue" },
        expense: { $sum: "$expense" },
        profit: { $sum: "$profit" },
        orderCount: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const monthlyInflow = await Inflow.aggregate([
    { $match: { date: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
        },
        total: { $sum: "$amount" },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const monthlyExpense = await Expense.aggregate([
    { $match: { date: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
        },
        total: { $sum: "$amount" },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const monthNames = [
    "", "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const formatMonth = (item) => ({
    label: `${monthNames[item._id.month]} ${item._id.year}`,
    year: item._id.year,
    month: item._id.month,
  });

  return {
    orderTrend: monthlyOrders.map((m) => ({
      ...formatMonth(m),
      revenue: m.revenue,
      expense: m.expense,
      profit: m.profit,
      orderCount: m.orderCount,
    })),
    inflowTrend: monthlyInflow.map((m) => ({
      ...formatMonth(m),
      total: m.total,
    })),
    expenseTrend: monthlyExpense.map((m) => ({
      ...formatMonth(m),
      total: m.total,
    })),
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. TOP CUSTOMERS (by revenue)
// GET /api/dashboard/top-customers
// ─────────────────────────────────────────────────────────────────────────────
exports.getTopCustomers = async () => {
  const topCustomers = await Order.aggregate([
    { $match: { status: "Completed" } },
    {
      $group: {
        _id: "$customerId",
        customerName: { $first: "$customerName" },
        totalRevenue: { $sum: "$revenue" },
        totalProfit: { $sum: "$profit" },
        orderCount: { $sum: 1 },
      },
    },
    { $sort: { totalRevenue: -1 } },
    { $limit: 5 },
  ]);

  return { topCustomers };
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. SHIPMENT STATUS SUMMARY
// GET /api/dashboard/shipment-status
// ─────────────────────────────────────────────────────────────────────────────
exports.getShipmentStatus = async () => {
  const shipmentByStatus = await Shipment.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 }, totalAmount: { $sum: "$amount" } } },
    { $sort: { count: -1 } },
  ]);

  const totalShipments = await Shipment.countDocuments();

  return {
    total: totalShipments,
    byStatus: shipmentByStatus,
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// 6. ACADEMY SUMMARY (Students, Enrollments, Fee)
// GET /api/dashboard/academy-summary
// ─────────────────────────────────────────────────────────────────────────────
exports.getAcademySummary = async () => {
  const enrollmentByStatus = await Enrollment.aggregate([
    { $group: { _id: "$paymentStatus", count: { $sum: 1 }, totalFee: { $sum: "$finalFee" } } },
  ]);

  const enrollmentByCourse = await Enrollment.aggregate([
    {
      $lookup: {
        from: "courses",
        localField: "courseId",
        foreignField: "_id",
        as: "course",
      },
    },
    { $unwind: { path: "$course",  preserveNullAndEmptyArrays: true } },
    {
      $group: {
        _id: "$courseId",
        courseName: { $first: "$course.courseName" },
        studentCount: { $sum: 1 },
        totalFeePaid: { $sum: "$paidFee" },
        totalFeeRemaining: { $sum: "$remainingFee" },
      },
    },
    { $sort: { studentCount: -1 } },
  ]);

  const studentByGender = await Student.aggregate([
    { $group: { _id: "$gender", count: { $sum: 1 } } },
  ]);

  const instructorCount = await Instructor.countDocuments({ status: "Active" });

  return {
    enrollmentByPaymentStatus: enrollmentByStatus,
    enrollmentByCourse,
    studentsByGender: studentByGender,
    activeInstructors: instructorCount,
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// 7. VENDOR PAYABLE SUMMARY
// GET /api/dashboard/vendor-summary
// ─────────────────────────────────────────────────────────────────────────────
exports.getVendorSummary = async () => {
  const vendorAgg = await Vendor.aggregate([
    {
      $group: {
        _id: null,
        totalPayable: { $sum: "$totalPayable" },
        totalPaid: { $sum: "$totalPaid" },
        remainingBalance: { $sum: "$remainingBalance" },
        vendorCount: { $sum: 1 },
      },
    },
  ]);

  const topVendorsByPayable = await Vendor.find()
    .sort({ remainingBalance: -1 })
    .limit(5)
    .select("vendorName serviceType totalPayable totalPaid remainingBalance");

  return {
    summary: vendorAgg[0] || {
      totalPayable: 0,
      totalPaid: 0,
      remainingBalance: 0,
      vendorCount: 0,
    },
    topVendorsByPayable,
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// 8. RECENT ACTIVITY (last 5 records from key modules)
// GET /api/dashboard/recent-activity
// ─────────────────────────────────────────────────────────────────────────────
exports.getRecentActivity = async () => {
  const [recentOrders, recentExpenses, recentInflows, recentEnrollments, recentShipments] =
    await Promise.all([
      Order.find().sort({ createdAt: -1 }).limit(5).select("orderId customerName revenue status date"),
      Expense.find().sort({ createdAt: -1 }).limit(5).select("date category amount settlement paymentMethod"),
      Inflow.find().sort({ createdAt: -1 }).limit(5).select("inflowId date inflowType amount sourceType"),
      Enrollment.find().sort({ createdAt: -1 }).limit(5).select("enrollmentId paidFee remainingFee paymentStatus status"),
      Shipment.find().sort({ createdAt: -1 }).limit(5).select("orderId vendorName shipmentDate amount status"),
    ]);

  return {
    recentOrders,
    recentExpenses,
    recentInflows,
    recentEnrollments,
    recentShipments,
  };
};