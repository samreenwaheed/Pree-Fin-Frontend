// seed.js  —  run with:  node seed.js
require("dotenv").config();
const mongoose = require("mongoose");

// ── SCHEMAS ────────────────────────────────────────────────────────────────

const customerSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    totalOrders:  { type: Number, default: 0 },
    phoneNo:      { type: String, required: true },
    companyName:  { type: String, required: true },
    totalRevenue: { type: Number, default: 0 },
    totalExpense: { type: Number, default: 0 },
    totalProfit:  { type: Number, default: 0 },
    address:      { type: String },
    status:       { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const orderSchema = new mongoose.Schema(
  {
    orderId:      { type: String, required: true, unique: true },
    orderName:    { type: String },
    customerId:   { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    customerName: { type: String },
    quantity:     { type: Number, required: true },
    date:         { type: Date, required: true },
    revenue:      { type: Number, default: 0 },
    discount:     { type: Number, default: 0 },
    expense:      { type: Number, default: 0 },
    profit:       { type: Number, default: 0 },
    status:       { type: String, enum: ["Pending", "Completed", "Cancelled"], default: "Pending" },
  },
  { timestamps: true }
);

const employeeSchema = new mongoose.Schema(
  {
    employeeName:  { type: String, required: true },
    roleType:      { type: String },
    payroll:       { type: Number, default: 0 },
    contact:       { type: String },
    paymentMethod: { type: String, enum: ["Cheque", "Bank Transfer", "Cash"] },
    status:        { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const expenseSchema = new mongoose.Schema(
  {
    date:                { type: Date, required: true },
    vendorName:          { type: String },
    orderName:           { type: String },
    employeeName:        { type: String },
    familyMemberName:    { type: String },
    businessExpenseType: { type: String },
    personalExpenseType: { type: String },
    category:            { type: String },
    amount:              { type: Number, required: true },
    settlement:          { type: String, enum: ["Credit", "Paid Now"] },
    paymentMethod:       { type: String, enum: ["Bank", "Cash", "JazzCash", "Card", "Cheque", "EasyPaisa"] },
  },
  { timestamps: true }
);

const outflowSchema = new mongoose.Schema(
  {
    date:                { type: Date, required: true },
    vendorName:          { type: String },
    type:                { type: String, enum: ["Expense", "Payment"] },
    orderName:           { type: String },
    employeeName:        { type: String },
    familyMemberName:    { type: String },
    businessExpenseType: { type: String },
    personalExpenseType: { type: String },
    category:            { type: String },
    amount:              { type: Number, required: true },
    settlement:          { type: String, enum: ["Credit", "Paid Now"] },
    paymentMethod:       { type: String, enum: ["Bank", "Cash", "JazzCash", "Card", "Cheque", "EasyPaisa"] },
  },
  { timestamps: true }
);

const paymentSchema = new mongoose.Schema(
  {
    date:          { type: Date, required: true },
    vendorName:    { type: String },
    orderName:     { type: String },
    amount:        { type: Number, required: true },
    paymentMethod: { type: String, enum: ["Bank", "Cash", "JazzCash", "Card", "Cheque", "EasyPaisa"] },
    note:          { type: String },
  },
  { timestamps: true }
);

const vendorSchema = new mongoose.Schema(
  {
    vendorName:            { type: String, required: true },
    serviceType:           { type: String },
    openingPayableBalance: { type: Number, default: 0 },
    totalPayable:          { type: Number, default: 0 },
    totalPaid:             { type: Number, default: 0 },
    remainingBalance:      { type: Number, default: 0 },
    address:               { type: String },
    contact:               { type: String },
    orderName:             { type: String },
  },
  { timestamps: true }
);

const shipmentSchema = new mongoose.Schema(
  {
    orderId:      { type: String, required: true },
    vendorName:   { type: String, required: true },
    shipmentDate: { type: Date, required: true },
    amount:       { type: Number, required: true },
    status:       { type: String, enum: ["In Transit", "Shipped", "Processing", "Delivered", "Pending"], default: "Pending" },
  },
  { timestamps: true }
);

const businessExpenseSchema = new mongoose.Schema(
  {
    expenseType:  { type: String, required: true },
    description:  { type: String },
    totalExpense: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const paymentMethodSchema = new mongoose.Schema(
  {
    method:       { type: String, required: true },
    description:  { type: String },
    totalExpense: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const familyExpenseSchema = new mongoose.Schema(
  {
    familyMemberName: { type: String, required: true },
    notes:            { type: String },
    totalExpense:     { type: Number, default: 0 },
    date:             { type: Date, required: true },
    contact:          { type: String },
  },
  { timestamps: true }
);

const personalExpenseSchema = new mongoose.Schema(
  {
    expenseType:  { type: String, required: true },
    description:  { type: String },
    totalExpense: { type: Number, default: 0 },
    date:         { type: Date, required: true },
  },
  { timestamps: true }
);

const inflowSchema = new mongoose.Schema(
  {
    inflowId:         { type: String, required: true, unique: true },
    date:             { type: Date, required: true },
    inflowType:       { type: String },
    sourceType:       { type: String },
    amount:           { type: Number, required: true },
    addedToBusiness:  { type: Boolean, default: false },
    businessAmount:   { type: Number, default: 0 },
    ownerKeptAmount:  { type: Number, default: 0 },
    linkedRecordId:   { type: String },
    notes:            { type: String },
  },
  { timestamps: true }
);

const investorSchema = new mongoose.Schema(
  {
    investorId:       { type: String, required: true, unique: true },
    date:             { type: Date, required: true },
    investorName:     { type: String, required: true },
    investedAmount:   { type: Number, default: 0 },
    investorPercent:  { type: Number, default: 0 },
    totalReturnDue:   { type: Number, default: 0 },
    totalPaidBack:    { type: Number, default: 0 },
    remainingPayable: { type: Number, default: 0 },
    status:           { type: String, enum: ["Active", "Closed"], default: "Active" },
    notes:            { type: String },
  },
  { timestamps: true }
);

const lenderSchema = new mongoose.Schema(
  {
    lenderId:         { type: String, required: true, unique: true },
    date:             { type: Date, required: true },
    lenderName:       { type: String, required: true },
    loanAmount:       { type: Number, default: 0 },
    addedToBusiness:  { type: Boolean, default: false },
    businessAmount:   { type: Number, default: 0 },
    ownerKeptAmount:  { type: Number, default: 0 },
    totalReturned:    { type: Number, default: 0 },
    remainingAmount:  { type: Number, default: 0 },
    dueDate:          { type: Date },
    responsibility:   { type: String, enum: ["Business", "Owner Personal"] },
    status:           { type: String, enum: ["Active", "Pending", "Closed"], default: "Active" },
  },
  { timestamps: true }
);

const ownerIncomeSchema = new mongoose.Schema(
  {
    incomeId:         { type: String, required: true, unique: true },
    date:             { type: Date, required: true },
    incomeType:       { type: String },
    sourceName:       { type: String },
    amount:           { type: Number, required: true },
    addedToBusiness:  { type: Boolean, default: false },
    businessAmount:   { type: Number, default: 0 },
    ownerKeptAmount:  { type: Number, default: 0 },
    notes:            { type: String },
  },
  { timestamps: true }
);

const instructorSchema = new mongoose.Schema(
  {
    instructorId:  { type: String, required: true, unique: true },
    instructorName:{ type: String, required: true },
    speciality:    { type: String },
    phone:         { type: String },
    email:         { type: String },
    salaryType:    { type: String, enum: ["Monthly", "Per Course"] },
    status:        { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const studentSchema = new mongoose.Schema(
  {
    studentId:    { type: String, required: true, unique: true },
    studentName:  { type: String, required: true },
    fatherName:   { type: String },
    phone:        { type: String },
    email:        { type: String },
    gender:       { type: String, enum: ["Male", "Female"] },
    joinDate:     { type: Date },
    status:       { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const courseSchema = new mongoose.Schema(
  {
    courseId:     { type: String, required: true, unique: true },
    courseName:   { type: String, required: true },
    category:     { type: String },
    duration:     { type: String },
    instructorId: { type: String },
    status:       { type: String, enum: ["Active", "Inactive"], default: "Active" },
    notes:        { type: String },
  },
  { timestamps: true }
);

const enrollmentSchema = new mongoose.Schema(
  {
    enrollmentId:      { type: String, required: true, unique: true },
    studentId:         { type: String },
    courseId:          { type: String },
    instructorId:      { type: String },
    agreedFee:         { type: Number, default: 0 },
    discount:          { type: Number, default: 0 },
    finalFee:          { type: Number, default: 0 },
    paidFee:           { type: Number, default: 0 },
    remainingFee:      { type: Number, default: 0 },
    paymentStatus:     { type: String, enum: ["Paid", "Partial", "Unpaid"], default: "Unpaid" },
    lastPaymentDate:   { type: Date },
    lastPaymentMethod: { type: String, enum: ["Cash", "Bank Transfer", "JazzCash", "EasyPaisa", "Cheque"] },
    enrollmentDate:    { type: Date },
    status:            { type: String, enum: ["Active", "Inactive", "Completed"], default: "Active" },
  },
  { timestamps: true }
);

// ── NEW: TYPE / SETTLEMENT / CATEGORY SCHEMAS ──────────────────────────────

const typeSchema = new mongoose.Schema(
  {
    typeName:     { type: String, required: true, unique: true, trim: true },
    description:  { type: String },
    applicableTo: {
      type: String,
      enum: ["Expense Log", "Payment Log", "Expense Log / Payment Log", "Expense Log / Vendor Table"],
      required: true,
    },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const settlementSchema = new mongoose.Schema(
  {
    settlementType: { type: String, required: true, unique: true, trim: true },
    description:    { type: String },
    applicableTo:   { type: String, default: "Expense only" },
    status:         { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const categorySchema = new mongoose.Schema(
  {
    categoryName: { type: String, required: true, unique: true, trim: true },
    description:  { type: String },
    relatedField: { type: String },
    status:       { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

// ── MODELS ─────────────────────────────────────────────────────────────────

const Customer        = mongoose.model("Customer",        customerSchema);
const Order           = mongoose.model("Order",           orderSchema);
const Employee        = mongoose.model("Employee",        employeeSchema);
const Expense         = mongoose.model("Expense",         expenseSchema);
const Outflow         = mongoose.model("Outflow",         outflowSchema);
const Payment         = mongoose.model("Payment",         paymentSchema);
const Vendor          = mongoose.model("Vendor",          vendorSchema);
const Shipment        = mongoose.model("Shipment",        shipmentSchema);
const BusinessExpense = mongoose.model("BusinessExpense", businessExpenseSchema);
const PaymentMethod   = mongoose.model("PaymentMethod",   paymentMethodSchema);
const FamilyExpense   = mongoose.model("FamilyExpense",   familyExpenseSchema);
const PersonalExpense = mongoose.model("PersonalExpense", personalExpenseSchema);
const Inflow          = mongoose.model("Inflow",          inflowSchema);
const Investor        = mongoose.model("Investor",        investorSchema);
const Lender          = mongoose.model("Lender",          lenderSchema);
const OwnerIncome     = mongoose.model("OwnerIncome",     ownerIncomeSchema);
const Instructor      = mongoose.model("Instructor",      instructorSchema);
const Student         = mongoose.model("Student",         studentSchema);
const Course          = mongoose.model("Course",          courseSchema);
const Enrollment      = mongoose.model("Enrollment",      enrollmentSchema);
const Type            = mongoose.model("Type",            typeSchema);
const Settlement      = mongoose.model("Settlement",       settlementSchema);
const Category        = mongoose.model("Category",        categorySchema);

// ── SEED DATA ──────────────────────────────────────────────────────────────

const customersData = [
  { customerName: "Hassan Traders",   totalOrders: 1, phoneNo: "+92 345 7788990", companyName: "Hassan Traders Pvt Ltd", totalRevenue: 80000, totalExpense: 20000, totalProfit: 55000, address: "Lahore",     status: "Active" },
  { customerName: "Bright Store",     totalOrders: 1, phoneNo: "+92 312 4455667", companyName: "Bright Store",           totalRevenue: 45000, totalExpense: 12000, totalProfit: 31000, address: "Karachi",    status: "Active" },
  { customerName: "Royal Boutique",   totalOrders: 1, phoneNo: "+92 321 9988776", companyName: "Royal Boutique",         totalRevenue: 60000, totalExpense: 18000, totalProfit: 39000, address: "Islamabad",  status: "Active" },
  { customerName: "Zain Enterprises", totalOrders: 1, phoneNo: "+92 333 1122334", companyName: "Zain Enterprises",       totalRevenue: 95000, totalExpense: 30000, totalProfit: 58000, address: "Faisalabad", status: "Active" },
  { customerName: "Noor Collection",  totalOrders: 1, phoneNo: "+92 300 5566778", companyName: "Noor Collection",        totalRevenue: 35000, totalExpense:  9000, totalProfit: 24500, address: "Multan",     status: "Active" },
];

const ordersData = [
  { orderId: "ORD-001", orderName: "ABC Supplier", customerName: "Hassan Traders",   quantity: 1000, date: new Date("2026-05-01"), revenue: 80000, discount: 5000, expense: 20000, profit: 55000, status: "Completed" },
  { orderId: "ORD-002", orderName: "Printing",     customerName: "Bright Store",     quantity:  500, date: new Date("2026-05-02"), revenue: 45000, discount: 2000, expense: 12000, profit: 31000, status: "Completed" },
  { orderId: "ORD-003", orderName: "Stitching",    customerName: "Royal Boutique",   quantity:  700, date: new Date("2026-05-03"), revenue: 60000, discount: 3000, expense: 18000, profit: 39000, status: "Completed" },
  { orderId: "ORD-004", orderName: "Tahah",        customerName: "Zain Enterprises", quantity:  110, date: new Date("2026-05-04"), revenue: 95000, discount: 7000, expense: 30000, profit: 58000, status: "Pending"   },
  { orderId: "ORD-005", orderName: "Embroidery",   customerName: "Noor Collection",  quantity:  900, date: new Date("2026-05-05"), revenue: 35000, discount: 1500, expense:  9000, profit: 24500, status: "Completed" },
];

const employeesData = [
  { employeeName: "Ali Raza",    roleType: "Manager",         payroll: 45000, contact: "+92 301 1234567", paymentMethod: "Bank Transfer", status: "Active"   },
  { employeeName: "Sara Khan",   roleType: "Accountant",      payroll: 35000, contact: "+92 302 2345678", paymentMethod: "Bank Transfer", status: "Active"   },
  { employeeName: "Usman Tariq", roleType: "Sales Executive", payroll: 28000, contact: "+92 303 3456789", paymentMethod: "Cash",          status: "Active"   },
  { employeeName: "Hina Malik",  roleType: "Designer",        payroll: 32000, contact: "+92 304 4567890", paymentMethod: "Bank Transfer", status: "Active"   },
  { employeeName: "Bilal Ahmed", roleType: "Delivery Boy",    payroll: 18000, contact: "+92 305 5678901", paymentMethod: "Cash",          status: "Inactive" },
];

const expensesData = [
  { date: new Date("2026-05-01"), vendorName: "PakPrint",     orderName: "ORD-001", category: "Business", businessExpenseType: "Printing",    amount:  8000, settlement: "Paid Now", paymentMethod: "Bank"     },
  { date: new Date("2026-05-02"), vendorName: "",             orderName: "",        category: "Payroll",  businessExpenseType: "Salary",       amount: 45000, settlement: "Paid Now", paymentMethod: "Bank",     employeeName: "Ali Raza"  },
  { date: new Date("2026-05-03"), vendorName: "Utility Dept", orderName: "",        category: "Business", businessExpenseType: "Utilities",    amount:  5500, settlement: "Paid Now", paymentMethod: "Cash"     },
  { date: new Date("2026-05-04"), vendorName: "",             orderName: "",        category: "Personal", personalExpenseType: "Groceries",    amount: 12000, settlement: "Paid Now", paymentMethod: "Cash",     familyMemberName: "Wife"  },
  { date: new Date("2026-05-05"), vendorName: "Courier Co",  orderName: "ORD-003", category: "Business", businessExpenseType: "Delivery",     amount:  2500, settlement: "Credit",   paymentMethod: "JazzCash" },
];

const outflowsData = [
  { date: new Date("2026-05-01"), vendorName: "PakPrint",     type: "Expense",  orderName: "ORD-001", category: "Business", businessExpenseType: "Printing",      amount:  8000, settlement: "Paid Now", paymentMethod: "Bank"     },
  { date: new Date("2026-05-02"), vendorName: "Fabric House", type: "Payment",  orderName: "ORD-002", category: "Business", businessExpenseType: "Raw Material",   amount: 20000, settlement: "Paid Now", paymentMethod: "Cheque"   },
  { date: new Date("2026-05-03"), vendorName: "Utility Dept", type: "Expense",  orderName: "",        category: "Business", businessExpenseType: "Utilities",      amount:  5500, settlement: "Paid Now", paymentMethod: "Cash"     },
  { date: new Date("2026-05-04"), vendorName: "Courier Co",   type: "Payment",  orderName: "ORD-003", category: "Business", businessExpenseType: "Delivery",       amount:  2500, settlement: "Credit",   paymentMethod: "JazzCash" },
  { date: new Date("2026-05-05"), vendorName: "Zara Fabrics", type: "Payment",  orderName: "ORD-004", category: "Business", businessExpenseType: "Raw Material",   amount: 15000, settlement: "Paid Now", paymentMethod: "Bank"     },
];

const paymentsData = [
  { date: new Date("2026-05-01"), vendorName: "Fabric House", orderName: "ORD-001", amount: 20000, paymentMethod: "Cheque",   note: "First installment" },
  { date: new Date("2026-05-02"), vendorName: "PakPrint",     orderName: "ORD-002", amount:  8000, paymentMethod: "Bank",     note: "Printing charges"  },
  { date: new Date("2026-05-03"), vendorName: "Courier Co",   orderName: "ORD-003", amount:  2500, paymentMethod: "JazzCash", note: "Delivery fee"      },
  { date: new Date("2026-05-04"), vendorName: "Zara Fabrics", orderName: "ORD-004", amount: 15000, paymentMethod: "Bank",     note: "Fabric payment"    },
  { date: new Date("2026-05-05"), vendorName: "Fabric House", orderName: "ORD-005", amount: 10000, paymentMethod: "Cash",     note: "Final settlement"  },
];

const vendorsData = [
  { vendorName: "Fabric House", serviceType: "Raw Material", openingPayableBalance:  5000, totalPayable: 50000, totalPaid: 30000, remainingBalance: 20000, address: "Lahore",     contact: "+92 42 1234567", orderName: "ORD-001" },
  { vendorName: "PakPrint",     serviceType: "Printing",     openingPayableBalance:     0, totalPayable: 16000, totalPaid: 16000, remainingBalance:     0, address: "Karachi",    contact: "+92 21 7654321", orderName: "ORD-002" },
  { vendorName: "Courier Co",   serviceType: "Delivery",     openingPayableBalance:  2000, totalPayable:  7500, totalPaid:  5000, remainingBalance:  2500, address: "Islamabad",  contact: "+92 51 9876543", orderName: "ORD-003" },
  { vendorName: "Zara Fabrics", serviceType: "Raw Material", openingPayableBalance: 10000, totalPayable: 40000, totalPaid: 25000, remainingBalance: 15000, address: "Faisalabad", contact: "+92 41 3456789", orderName: "ORD-004" },
  { vendorName: "Utility Dept", serviceType: "Utilities",    openingPayableBalance:     0, totalPayable: 11000, totalPaid: 11000, remainingBalance:     0, address: "Multan",     contact: "+92 61 8765432", orderName: ""        },
];

const shipmentsData = [
  { orderId: "ORD-001", vendorName: "DHL",       shipmentDate: new Date("2026-05-01"), amount: 25000, status: "In Transit"  },
  { orderId: "ORD-002", vendorName: "Cargo Link", shipmentDate: new Date("2026-05-02"), amount: 40000, status: "Shipped"     },
  { orderId: "ORD-003", vendorName: "Export Box", shipmentDate: new Date("2026-05-03"), amount: 35000, status: "Processing"  },
  { orderId: "ORD-004", vendorName: "DHL",        shipmentDate: new Date("2026-05-04"), amount: 30000, status: "Delivered"   },
  { orderId: "ORD-005", vendorName: "Cargo Link", shipmentDate: new Date("2026-05-05"), amount: 50000, status: "Pending"     },
];

const businessExpensesData = [
  { expenseType: "Marketing",   description: "Ads, promotions, and campaign",       totalExpense:  8000 },
  { expenseType: "Packing",     description: "Boxes, bags, labels, and wrapping",   totalExpense: 12000 },
  { expenseType: "Delivery",    description: "Courier and transportation charges",   totalExpense:  6000 },
  { expenseType: "Office Rent", description: "Monthly office/shop rent",             totalExpense: 25000 },
  { expenseType: "Utilities",   description: "Electricity, gas, water, internet",   totalExpense: 15000 },
];

const paymentMethodsData = [
  { method: "Cash",     description: "Payment made by cash",                totalExpense: 12500 },
  { method: "Bank",     description: "Payment made using JazzCash",         totalExpense:  7500 },
  { method: "JazzCash", description: "Payment made using Easypaisa",        totalExpense:  6000 },
  { method: "EasyPaisa",description: "Payment made by cheque",              totalExpense:  8000 },
  { method: "Cheque",   description: "Payment made through bank transfer",  totalExpense:  3000 },
];

const familyExpensesData = [
  { familyMemberName: "Ahmed",   notes: "Food",       totalExpense: 25000, date: new Date("2026-05-01"), contact: "0301-1111111" },
  { familyMemberName: "Fatima",  notes: "Shopping",   totalExpense: 40000, date: new Date("2026-05-02"), contact: "0301-1111111" },
  { familyMemberName: "Brother", notes: "Clothing",   totalExpense: 10000, date: new Date("2026-05-03"), contact: "0301-1111111" },
  { familyMemberName: "Mother",  notes: "Health Care",totalExpense: 75000, date: new Date("2026-05-04"), contact: "0301-1111111" },
  { familyMemberName: "Zara",    notes: "Education",  totalExpense: 60000, date: new Date("2026-05-05"), contact: "0301-1111111" },
];

const personalExpensesData = [
  { expenseType: "Grocery",     description: "Home Grocery and food items",            totalExpense:  25000, date: new Date("2026-05-02") },
  { expenseType: "Medical",     description: "Doctor, medicine and health expenses",   totalExpense:  40000, date: new Date("2026-05-02") },
  { expenseType: "Education",   description: "School, Books, and Fees",                totalExpense: 150000, date: new Date("2026-05-04") },
  { expenseType: "Fuel",        description: "Personal vehicle fuel",                  totalExpense: 220000, date: new Date("2026-05-04") },
  { expenseType: "Mobile Bill", description: "Personal mobile and internet bill",      totalExpense:  10000, date: new Date("2026-05-01") },
];

const inflowsData = [
  { inflowId: "INF-001", date: new Date("2026-05-08"), inflowType: "Order Revenue", sourceType: "GymFlex USA",   amount: 150000, addedToBusiness: true,  businessAmount: 150000, ownerKeptAmount:      0, linkedRecordId: "ORD-001", notes: "Oversized tees order payment"  },
  { inflowId: "INF-002", date: new Date("2026-05-08"), inflowType: "Course Fee",    sourceType: "Ali Hamza",     amount:  10000, addedToBusiness: true,  businessAmount: 100000, ownerKeptAmount:      0, linkedRecordId: "ENR-001", notes: "Web Development fee received"  },
  { inflowId: "INF-003", date: new Date("2026-05-08"), inflowType: "Investor",      sourceType: "Ali Khan",      amount: 500000, addedToBusiness: true,  businessAmount:      0, ownerKeptAmount:      0, linkedRecordId: "INV-001", notes: "Investor funding"              },
  { inflowId: "INF-004", date: new Date("2026-05-08"), inflowType: "Lender",        sourceType: "Ahmed Loan",    amount: 100000, addedToBusiness: true,  businessAmount: 100000, ownerKeptAmount:      0, linkedRecordId: "LEN-001", notes: "Loan added to business"        },
  { inflowId: "INF-005", date: new Date("2026-05-08"), inflowType: "Owner Income",  sourceType: "Stock Profit",  amount:  45000, addedToBusiness: false, businessAmount:      0, ownerKeptAmount:  45000, linkedRecordId: "INC-001", notes: "Owner kept personally"         },
];

const investorsData = [
  { investorId: "INV-001", date: new Date("2026-05-01"), investorName: "Ali Khan",        investedAmount: 500000, investorPercent: 20, totalReturnDue: 120000, totalPaidBack:  50000, remainingPayable:  70000, status: "Active", notes: "Profit-share investor"          },
  { investorId: "INV-002", date: new Date("2026-05-01"), investorName: "Bilal Traders",   investedAmount: 300000, investorPercent: 10, totalReturnDue:  40000, totalPaidBack:  25000, remainingPayable:  35000, status: "Active", notes: "Silent investor"                },
  { investorId: "INV-003", date: new Date("2026-05-01"), investorName: "Hassan Group",    investedAmount: 700000, investorPercent: 25, totalReturnDue: 150000, totalPaidBack:  80000, remainingPayable:  70000, status: "Active", notes: "Expansion investor"             },
  { investorId: "INV-004", date: new Date("2026-05-04"), investorName: "Umar Ventures",   investedAmount: 400000, investorPercent: 15, totalReturnDue:  75000, totalPaidBack:  30000, remainingPayable:  45000, status: "Active", notes: "Short-term investor"            },
  { investorId: "INV-005", date: new Date("2026-05-04"), investorName: "Ahmed Holdings",  investedAmount: 250000, investorPercent:  8, totalReturnDue:  40000, totalPaidBack:  10000, remainingPayable:  30000, status: "Active", notes: "Business support investor"      },
];

const lendersData = [
  { lenderId: "LEN-001", date: new Date("2026-05-08"), lenderName: "Ahmed Loan",    loanAmount: 100000, addedToBusiness: true,  businessAmount: 100000, ownerKeptAmount:      0, totalReturned: 20000, remainingAmount:  70000, dueDate: new Date("2026-08-01"), responsibility: "Business",       status: "Active"  },
  { lenderId: "LEN-002", date: new Date("2026-05-08"), lenderName: "Family Support",loanAmount:  50000, addedToBusiness: false, businessAmount:      0, ownerKeptAmount:  50000, totalReturned:     0, remainingAmount:  50000, dueDate: null,                  responsibility: "Owner Personal",  status: "Pending" },
  { lenderId: "LEN-003", date: new Date("2026-05-09"), lenderName: "Meezan Bank",   loanAmount: 500000, addedToBusiness: true,  businessAmount: 500000, ownerKeptAmount:      0, totalReturned:100000, remainingAmount:  70000, dueDate: new Date("2027-05-01"), responsibility: "Business",       status: "Active"  },
  { lenderId: "LEN-004", date: new Date("2026-05-09"), lenderName: "Ali Finance",   loanAmount: 250000, addedToBusiness: true,  businessAmount: 250000, ownerKeptAmount:      0, totalReturned: 50000, remainingAmount:  45000, dueDate: new Date("2026-12-01"), responsibility: "Business",       status: "Active"  },
  { lenderId: "LEN-005", date: new Date("2026-05-10"), lenderName: "Hassan Credit", loanAmount: 150000, addedToBusiness: false, businessAmount:      0, ownerKeptAmount: 150000, totalReturned: 30000, remainingAmount:  30000, dueDate: new Date("2026-09-15"), responsibility: "Owner Personal",  status: "Active"  },
];

const ownerIncomesData = [
  { incomeId: "INC-001", date: new Date("2026-05-08"), incomeType: "Stock Profit",   sourceName: "PSX Trading",   amount: 45000, addedToBusiness: false, businessAmount:     0, ownerKeptAmount: 45000, notes: "Owner kept personally"    },
  { incomeId: "INC-002", date: new Date("2026-05-08"), incomeType: "Owner Savings",  sourceName: "Personal Cash", amount: 80000, addedToBusiness: true,  businessAmount: 80000, ownerKeptAmount:     0, notes: "Added to business"        },
  { incomeId: "INC-003", date: new Date("2026-05-09"), incomeType: "Rental Income",  sourceName: "Plaza Rent",    amount: 25000, addedToBusiness: false, businessAmount:     0, ownerKeptAmount: 25000, notes: "Monthly rental income"    },
  { incomeId: "INC-004", date: new Date("2026-05-09"), incomeType: "Freelancing",    sourceName: "Fiverr Client", amount: 70000, addedToBusiness: true,  businessAmount: 70000, ownerKeptAmount:     0, notes: "Added to business"        },
  { incomeId: "INC-005", date: new Date("2026-05-10"), incomeType: "YouTube Income", sourceName: "Adsense",       amount: 12000, addedToBusiness: false, businessAmount:     0, ownerKeptAmount: 12000, notes: "Owner kept personal"      },
];

const instructorsData = [
  { instructorId: "INS-001", instructorName: "Usman Tariq",    speciality: "Full Stack Development", phone: "03001234567", email: "usman@gmail.com",    salaryType: "Monthly",    status: "Active" },
  { instructorId: "INS-002", instructorName: "Sana Malik",     speciality: "Graphic Design",         phone: "03111234567", email: "sana@gmail.com",     salaryType: "Monthly",    status: "Active" },
  { instructorId: "INS-003", instructorName: "Abdullah Noor",  speciality: "AI Specialist",          phone: "03221234567", email: "abdullah@gmail.com", salaryType: "Per Course", status: "Active" },
  { instructorId: "INS-004", instructorName: "Hamza Ali",      speciality: "SEO & Marketing",        phone: "03331234567", email: "hamza@gmail.com",    salaryType: "Per Course", status: "Active" },
  { instructorId: "INS-005", instructorName: "Zain Ahmed",     speciality: "Video Editing",          phone: "03441234567", email: "zain@gmail.com",     salaryType: "Monthly",    status: "Active" },
];

const studentsData = [
  { studentId: "STD-001", studentName: "Ali Hamza",   fatherName: "Naveed Akhtar", phone: "03001234567", email: "ali@gmail.com",    gender: "Male",   joinDate: new Date("2026-05-01"), status: "Active" },
  { studentId: "STD-002", studentName: "Fatima Noor", fatherName: "Imran Yousaf",  phone: "03111234567", email: "fatima@gmail.com", gender: "Female", joinDate: new Date("2026-05-02"), status: "Active" },
  { studentId: "STD-003", studentName: "Ahmed Raza",  fatherName: "Raza Hussain",  phone: "03221234567", email: "ahmad@gmail.com",  gender: "Male",   joinDate: new Date("2026-05-03"), status: "Active" },
  { studentId: "STD-004", studentName: "Ayesha Khan", fatherName: "Shahid Khan",   phone: "03331234567", email: "ayesha@gmail.com", gender: "Female", joinDate: new Date("2026-05-04"), status: "Active" },
  { studentId: "STD-005", studentName: "Bilal Ahmed", fatherName: "Javed Ahmed",   phone: "03441234567", email: "bilal@gmail.com",  gender: "Male",   joinDate: new Date("2026-05-05"), status: "Active" },
];

const coursesData = [
  { courseId: "CRS-001", courseName: "Web Development", category: "Development", duration: "3 Months", instructorId: "INS-001", status: "Active", notes: "Fee decided at enrollment"   },
  { courseId: "CRS-002", courseName: "Graphic Design",  category: "Design",      duration: "2 Months", instructorId: "INS-002", status: "Active", notes: "Fee depends on student"      },
  { courseId: "CRS-003", courseName: "AI & Agentic AI", category: "AI",          duration: "4 Months", instructorId: "INS-003", status: "Active", notes: "Advanced course"             },
  { courseId: "CRS-004", courseName: "SEO & Marketing", category: "Marketing",   duration: "2 Months", instructorId: "INS-004", status: "Active", notes: "Practical projects included" },
  { courseId: "CRS-005", courseName: "Video Editing",   category: "Media",       duration: "2 Months", instructorId: "INS-005", status: "Active", notes: "Editing portfolio"           },
];

const enrollmentsData = [
  { enrollmentId: "ENR-001", studentId: "STD-001", courseId: "CRS-001", instructorId: "INS-001", agreedFee: 50000, discount: 5000, finalFee: 45000, paidFee: 20000, remainingFee: 25000, paymentStatus: "Partial", lastPaymentDate: new Date("2026-05-08"), lastPaymentMethod: "Cash",          enrollmentDate: new Date("2026-05-01"), status: "Active" },
  { enrollmentId: "ENR-002", studentId: "STD-002", courseId: "CRS-001", instructorId: "INS-002", agreedFee: 35000, discount: 5000, finalFee: 30000, paidFee: 30000, remainingFee:     0, paymentStatus: "Paid",    lastPaymentDate: new Date("2026-05-08"), lastPaymentMethod: "EasyPaisa",     enrollmentDate: new Date("2026-05-02"), status: "Active" },
  { enrollmentId: "ENR-003", studentId: "STD-003", courseId: "CRS-001", instructorId: "INS-003", agreedFee: 70000, discount:10000, finalFee: 60000, paidFee: 10000, remainingFee: 50000, paymentStatus: "Partial", lastPaymentDate: new Date("2026-05-08"), lastPaymentMethod: "JazzCash",      enrollmentDate: new Date("2026-05-03"), status: "Active" },
  { enrollmentId: "ENR-004", studentId: "STD-004", courseId: "CRS-001", instructorId: "INS-004", agreedFee: 30000, discount:    0, finalFee: 30000, paidFee:     0, remainingFee: 30000, paymentStatus: "Unpaid",  lastPaymentDate: null,                   lastPaymentMethod: null,            enrollmentDate: new Date("2026-05-04"), status: "Active" },
  { enrollmentId: "ENR-005", studentId: "STD-005", courseId: "CRS-001", instructorId: "INS-005", agreedFee: 32000, discount: 4000, finalFee: 28000, paidFee: 28000, remainingFee:     0, paymentStatus: "Paid",    lastPaymentDate: new Date("2026-05-08"), lastPaymentMethod: "Bank Transfer", enrollmentDate: new Date("2026-05-05"), status: "Active" },
];

// ── NEW: TYPE / SETTLEMENT / CATEGORY DATA (from reference tables) ─────────

const typesData = [
  { typeName: "Expense",         description: "Record a new outgoing expense",          applicableTo: "Expense Log",                  status: "Active" },
  { typeName: "Payment",         description: "Record payment against payable amount",  applicableTo: "Payment Log",                  status: "Active" },
  { typeName: "Adjustment",      description: "Balance correction or manual adjustment", applicableTo: "Expense Log / Payment Log",    status: "Active" },
  { typeName: "Refund",          description: "Money returned from vendor or supplier",  applicableTo: "Payment Log",                  status: "Active" },
  { typeName: "Opening Balance", description: "Starting payable or balance entry",       applicableTo: "Expense Log / Vendor Table",   status: "Active" },
];

const settlementsData = [
  { settlementType: "Credit",        description: "Expense recorded but not paid yet",            applicableTo: "Expense only", status: "Active" },
  { settlementType: "Paid Now",      description: "Expense recorded and paid immediately",         applicableTo: "Expense only", status: "Active" },
  { settlementType: "Partial Paid",  description: "Some amount paid, remaining on credit",         applicableTo: "Expense only", status: "Active" },
  { settlementType: "Advance Paid",  description: "Payment made before final bill",                applicableTo: "Expense only", status: "Active" },
  { settlementType: "Adjusted",      description: "Expense adjusted against previous balance",     applicableTo: "Expense only", status: "Active" },
];

const categoriesData = [
  { categoryName: "Vendor",   description: "Expense or payment related to vendor",  relatedField: "Vendor Name dropdown",          status: "Active" },
  { categoryName: "Order",    description: "Expense related to a customer order",   relatedField: "Order Name dropdown",           status: "Active" },
  { categoryName: "Employee", description: "Expense related to employee",          relatedField: "Employee Name dropdown",         status: "Active" },
  { categoryName: "Family",   description: "Personal family expense",              relatedField: "Family Member Name dropdown",    status: "Active" },
  { categoryName: "Business", description: "General business expense",            relatedField: "Business Expense Type dropdown", status: "Active" },
];

// ── MAIN SEED FUNCTION ─────────────────────────────────────────────────────

async function seed() {
  const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/PREEFIN";

  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅  Connected to MongoDB");

    // Clear all collections
    await Promise.all([
      Customer.deleteMany({}),        Order.deleteMany({}),
      Employee.deleteMany({}),        Expense.deleteMany({}),
      Outflow.deleteMany({}),         Payment.deleteMany({}),
      Vendor.deleteMany({}),          Shipment.deleteMany({}),
      BusinessExpense.deleteMany({}), PaymentMethod.deleteMany({}),
      FamilyExpense.deleteMany({}),   PersonalExpense.deleteMany({}),
      Inflow.deleteMany({}),          Investor.deleteMany({}),
      Lender.deleteMany({}),          OwnerIncome.deleteMany({}),
      Instructor.deleteMany({}),      Student.deleteMany({}),
      Course.deleteMany({}),          Enrollment.deleteMany({}),
      Type.deleteMany({}),            Settlement.deleteMany({}),
      Category.deleteMany({}),
    ]);
    console.log("🗑   Cleared all existing collections");

    // Customers + Orders (linked)
    const insertedCustomers = await Customer.insertMany(customersData);
    console.log(`👥  Inserted ${insertedCustomers.length} customers`);

    const customerMap = {};
    insertedCustomers.forEach((c) => (customerMap[c.customerName] = c._id));
    const ordersWithIds = ordersData.map((o) => ({ ...o, customerId: customerMap[o.customerName] }));
    const insertedOrders = await Order.insertMany(ordersWithIds);
    console.log(`📦  Inserted ${insertedOrders.length} orders`);

    // All other collections
    const results = await Promise.all([
      Employee.insertMany(employeesData),
      Expense.insertMany(expensesData),
      Outflow.insertMany(outflowsData),
      Payment.insertMany(paymentsData),
      Vendor.insertMany(vendorsData),
      Shipment.insertMany(shipmentsData),
      BusinessExpense.insertMany(businessExpensesData),
      PaymentMethod.insertMany(paymentMethodsData),
      FamilyExpense.insertMany(familyExpensesData),
      PersonalExpense.insertMany(personalExpensesData),
      Inflow.insertMany(inflowsData),
      Investor.insertMany(investorsData),
      Lender.insertMany(lendersData),
      OwnerIncome.insertMany(ownerIncomesData),
      Instructor.insertMany(instructorsData),
      Student.insertMany(studentsData),
      Course.insertMany(coursesData),
      Enrollment.insertMany(enrollmentsData),
      Type.insertMany(typesData),
      Settlement.insertMany(settlementsData),
      Category.insertMany(categoriesData),
    ]);

    const labels = ["employees","expenses","outflows","payments","vendors","shipments",
                    "businessExpenses","paymentMethods","familyExpenses","personalExpenses",
                    "inflows","investors","lenders","ownerIncomes","instructors",
                    "students","courses","enrollments","types","settlements","categories"];
    const icons  = ["🧑","💸","📤","💳","🏪","🚚","📊","💰","👨‍👩‍👧","🧾","📥","💼","🏦","👤","🎓","🧑‍🎓","📚","📋","🏷️","🧮","📂"];
    results.forEach((r, i) => console.log(`${icons[i]}  Inserted ${r.length} ${labels[i]}`));

    console.log("\n🎉  Seed complete! All 23 collections ready in MongoDB.");
  } catch (err) {
    console.error("❌  Seed failed:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌  Disconnected from MongoDB");
  }
}

seed();