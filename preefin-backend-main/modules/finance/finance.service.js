const Order    = require("../orders/order.model.js");
const Expense  = require("../expenses/expenses.model.js");
const Payment  = require("../payments/payment.model.js");
const Inflow   = require("../Inflow/Inflow.model.js");
const Outflow  = require("../outflow/outflow.model.js");
const Investor = require("../Investor/Investor.model.js");
const Lender   = require("../Lender/Lender.model.js");
const OwnerIncome    = require("../OwnerIncome/OwnerIncome.model.js");
const FamilyExpense  = require("../FamilyExpense/FamilyExpense.model.js");
const PersonalExpense= require("../PersonalExpense/PersonalExpense.model.js");
const Employee = require("../employees/employee.model.js");
const Enrollment = require("../Enrollment/Enrollment.model.js");

// ── 1. ORDER PROFIT ────────────────────────────────────────────────────────
exports.getOrderProfit = async (orderId) => {
  const order = await Order.findById(orderId);
  if (!order) throw new Error("Order not found");

  const profit = order.revenue - order.discount - order.expense;
  return {
    orderId:     order.orderId,
    orderName:   order.orderName,
    revenue:     order.revenue,
    discount:    order.discount,
    expense:     order.expense,
    profit:      profit,
    status:      order.status,
  };
};

// ── 2. BUSINESS SUMMARY ────────────────────────────────────────────────────

exports.getBusinessSummary = async () => {
  const orders   = await Order.find();
  const expenses = await Expense.find();
  const payments = await Payment.find();

  const totalRevenue  = orders.reduce((sum, o) => sum + (o.revenue || 0), 0);
  const totalDiscount = orders.reduce((sum, o) => sum + (o.discount || 0), 0);
  const totalExpense = orders.reduce((s, o) => s + (o.expense || 0), 0);
  const netProfit     = totalRevenue - totalDiscount - totalExpense;

  const pendingOrders = orders.filter(o => o.status === "Pending");
  const pendingReceivables = pendingOrders.reduce((sum, o) => sum + (o.revenue || 0), 0);

  const totalPaid    = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const totalPayable = orders.reduce((sum, o) => sum + (o.expense || 0), 0);
  const pendingPayables = totalPayable - totalPaid;

  return {
    totalRevenue,
    totalDiscount,
    totalExpense,
    netProfit,
    pendingReceivables,
    pendingPayables,
    totalOrders:    orders.length,
    completedOrders: orders.filter(o => o.status === "Completed").length,
    pendingOrders:  pendingOrders.length,
  };
};

// ── 3. INFLOW SUMMARY ──────────────────────────────────────────────────────
exports.getInflowSummary = async () => {
  const orders      = await Order.find({ status: "Completed" });
  const investors   = await Investor.find();
  const lenders     = await Lender.find();
  const ownerIncomes= await OwnerIncome.find();
  const enrollments = await Enrollment.find();

  const orderRevenue    = orders.reduce((sum, o) => sum + (o.revenue || 0), 0);
  const investorTotal   = investors.reduce((sum, i) => sum + (i.investedAmount || 0), 0);
  const lenderTotal     = lenders.reduce((sum, l) => sum + (l.loanAmount || 0), 0);
  const ownerTotal      = ownerIncomes.reduce((sum, o) => sum + (o.amount || 0), 0);
  const studentFeeTotal = enrollments.reduce((sum, e) => sum + (e.paidFee || 0), 0);

  const totalInflow = orderRevenue + investorTotal + lenderTotal + ownerTotal + studentFeeTotal;

  return {
    orderRevenue,
    investorTotal,
    lenderTotal,
    ownerIncomeTotal: ownerTotal,
    studentFeeTotal,
    totalInflow,
    breakdown: {
      orderRevenue:    ((orderRevenue / totalInflow) * 100).toFixed(1) + "%",
      investors:       ((investorTotal / totalInflow) * 100).toFixed(1) + "%",
      lenders:         ((lenderTotal / totalInflow) * 100).toFixed(1) + "%",
      ownerIncome:     ((ownerTotal / totalInflow) * 100).toFixed(1) + "%",
      studentFees:     ((studentFeeTotal / totalInflow) * 100).toFixed(1) + "%",
    }
  };
};

// ── 4. OUTFLOW SUMMARY ─────────────────────────────────────────────────────
exports.getOutflowSummary = async () => {
  const expenses        = await Expense.find();
  const payments        = await Payment.find();
  const familyExpenses  = await FamilyExpense.find();
  const personalExpenses= await PersonalExpense.find();
  const employees       = await Employee.find();

  const expenseTotal        = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  const paymentTotal        = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const familyTotal         = familyExpenses.reduce((sum, f) => sum + (f.totalExpense || 0), 0);
  const personalTotal       = personalExpenses.reduce((sum, p) => sum + (p.totalExpense || 0), 0);
  const payrollTotal        = employees.reduce((sum, e) => sum + (e.payroll || 0), 0);

  const totalOutflow = expenseTotal + paymentTotal + familyTotal + personalTotal + payrollTotal;

  return {
    expenseTotal,
    paymentTotal,
    familyExpenseTotal:   familyTotal,
    personalExpenseTotal: personalTotal,
    payrollTotal,
    totalOutflow,
    breakdown: {
      expenses:        ((expenseTotal / totalOutflow) * 100).toFixed(1) + "%",
      payments:        ((paymentTotal / totalOutflow) * 100).toFixed(1) + "%",
      familyExpenses:  ((familyTotal / totalOutflow) * 100).toFixed(1) + "%",
      personalExpenses:((personalTotal / totalOutflow) * 100).toFixed(1) + "%",
      payroll:         ((payrollTotal / totalOutflow) * 100).toFixed(1) + "%",
    }
  };
};

// ── 5. NET BALANCE ─────────────────────────────────────────────────────────
exports.getNetBalance = async () => {
  const inflow  = await exports.getInflowSummary();
  const outflow = await exports.getOutflowSummary();
  const netBalance = inflow.totalInflow - outflow.totalOutflow;

  return {
    totalInflow:  inflow.totalInflow,
    totalOutflow: outflow.totalOutflow,
    netBalance,
    status: netBalance >= 0 ? "Profit" : "Loss",
  };
};

// ── 6. INVESTOR RETURNS ────────────────────────────────────────────────────
exports.getInvestorSummary = async () => {
  const investors = await Investor.find();

  const totalInvested  = investors.reduce((sum, i) => sum + (i.investedAmount || 0), 0);
  const totalReturnDue = investors.reduce((sum, i) => sum + (i.totalReturnDue || 0), 0);
  const totalPaidBack  = investors.reduce((sum, i) => sum + (i.totalPaidBack || 0), 0);
  const totalRemaining = investors.reduce((sum, i) => sum + (i.remainingPayable || 0), 0);

  return {
    totalInvestors: investors.length,
    totalInvested,
    totalReturnDue,
    totalPaidBack,
    totalRemaining,
    investors: investors.map(i => ({
      name:             i.investorName,
      invested:         i.investedAmount,
      percent:          i.investorPercent,
      returnDue:        i.totalReturnDue,
      paidBack:         i.totalPaidBack,
      remaining:        i.remainingPayable,
      status:           i.status,
    }))
  };
};

// ── 7. LENDER SUMMARY ─────────────────────────────────────────────────────
exports.getLenderSummary = async () => {
  const lenders = await Lender.find();

  const totalLoans     = lenders.reduce((sum, l) => sum + (l.loanAmount || 0), 0);
  const totalReturned  = lenders.reduce((sum, l) => sum + (l.totalReturned || 0), 0);
  const totalRemaining = lenders.reduce((sum, l) => sum + (l.remainingAmount || 0), 0);

  return {
    totalLenders: lenders.length,
    totalLoans,
    totalReturned,
    totalRemaining,
    lenders: lenders.map(l => ({
      name:           l.lenderName,
      loanAmount:     l.loanAmount,
      totalReturned:  l.totalReturned,
      remaining:      l.remainingAmount,
      dueDate:        l.dueDate,
      status:         l.status,
    }))
  };
};

// ── 8. STUDENT FEE SUMMARY ────────────────────────────────────────────────
exports.getStudentFeeSummary = async () => {
  const enrollments = await Enrollment.find();

  const totalFees      = enrollments.reduce((sum, e) => sum + (e.finalFee || 0), 0);
  const totalCollected = enrollments.reduce((sum, e) => sum + (e.paidFee || 0), 0);
  const totalPending   = enrollments.reduce((sum, e) => sum + (e.remainingFee || 0), 0);

  return {
    totalStudents:  enrollments.length,
    totalFees,
    totalCollected,
    totalPending,
    paid:    enrollments.filter(e => e.paymentStatus === "Paid").length,
    partial: enrollments.filter(e => e.paymentStatus === "Partial").length,
    unpaid:  enrollments.filter(e => e.paymentStatus === "Unpaid").length,
  };
};

// ── CUSTOMER PROFITABILITY ─────────────────────────────
exports.getCustomerProfitability = async () => {
  const orders = await Order.find();

  const customers = {};

  orders.forEach(order => {
    const customer = order.customerName || "Unknown";

    if (!customers[customer]) {
      customers[customer] = {
        customerName: customer,
        revenue: 0,
        expense: 0,
        discount: 0,
        profit: 0,
        totalOrders: 0
      };
    }

    customers[customer].revenue += order.revenue || 0;
    customers[customer].expense += order.expense || 0;
    customers[customer].discount += order.discount || 0;
    customers[customer].totalOrders += 1;
  });

  Object.values(customers).forEach(customer => {
    customer.profit =
      customer.revenue -
      customer.expense -
      customer.discount;
  });

  return Object.values(customers);
};

exports.getMonthlyRevenue = async () => {
  const orders = await Order.find();

  const monthlyData = {};

  orders.forEach(order => {
    const month = new Date(order.createdAt).toLocaleString(
      "default",
      { month: "short", year: "numeric" }
    );

    monthlyData[month] =
      (monthlyData[month] || 0) + (order.revenue || 0);
  });

  return Object.keys(monthlyData).map(month => ({
    month,
    revenue: monthlyData[month]
  }));
};