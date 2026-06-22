// src/modules/lender.config.js

export const lenderConfig = {
  moduleName: "Lender",
  pageTitle: "LENDER MANAGEMENT",
  
  // KPI Metrics (Figma cards matching image_8d9560.png)
  kpis: [
    { id: "loan-amount", label: "LOAN AMOUNT", prefix: "PKR", value: "30,000" },
    { id: "pending-amount", label: "PENDING AMOUNT", prefix: "PKR", value: "10,000" },
    { id: "total-lender", label: "TOTAL LENDER", value: "20" }
  ],

  // Form Fields for Add/Edit Lender Modal
  formFields: [
    { name: "lenderId", label: "Lender ID", type: "text", required: true },
    { name: "lenderName", label: "Lender Name", type: "text", required: true },
    { name: "loanAmount", label: "Loan Amount", type: "number", required: true },
    { name: "dueDate", label: "Due Date", type: "date", required: true },
    { name: "responsibilityType", label: "Responsibility Type", type: "select", options: ["Owner", "Business"], required: true },
    { name: "status", label: "Status", type: "select", options: ["Active", "Settled"], required: true }
  ],

  // Table Columns for TanStack Table
  tableColumns: [
    { header: "Lender ID", accessorKey: "lenderId" },
    { header: "Name", accessorKey: "lenderName" },
    { header: "Loan Amount (PKR)", accessorKey: "loanAmount" },
    { header: "Pending (PKR)", accessorKey: "pendingAmount" },
    { header: "Due Date", accessorKey: "dueDate" },
    { header: "Status", accessorKey: "status" }
  ],

  // Mock data matching image_8d9560.png charts for now
  chartData: {
    lineChart: [
      { name: "Jan", balance: 30000 },
      { name: "Feb", balance: 28000 },
      { name: "Mar", balance: 25000 },
      { name: "Apr", balance: 23000 },
      { name: "May", balance: 21000 },
      { name: "Jun", balance: 18000 },
      { name: "Jul", balance: 15000 },
      { name: "Aug", balance: 13000 },
      { name: "Sep", balance: 12500 },
      { name: "Oct", balance: 12500 },
      { name: "Nov", balance: 12000 },
      { name: "Dec", balance: 14000 }
    ],
    pieChart: [
      { name: "Lender", value: 40, color: "#A855F7" },
      { name: "Investor", value: 30, color: "#2D1B69" },
      { name: "Orders", value: 15, color: "#F5A623" },
      { name: "Owner", value: 10, color: "#06B6D4" },
      { name: "Courses", value: 5, color: "#1E3A8A" }
    ]
  }
};