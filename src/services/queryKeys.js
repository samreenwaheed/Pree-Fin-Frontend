// QUERY KEYS — saari jagah ek consistent naam use karo
export const QUERY_KEYS = {
  // Inflow
  inflows: ['inflows'],
  inflowLogs: ['inflow-logs'],

  // Investors / Lenders / Owner
  investors: ['investors'],
  lenders: ['lenders'],
  ownerIncomes: ['owner-incomes'],

  // Outflow
  outflows: ['outflows'],
  expenseLogs: ['expense-logs'],
  paymentLogs: ['payment-logs'],

  // Vendor
  vendors: ['vendors'],

  // Education
  students: ['students'],
  courses: ['courses'],
  instructors: ['instructors'],
  enrollments: ['enrollments'],

  // Sales / HR
  orders: ['orders'],
  customers: ['customers'],
  employees: ['employees'],
  shipments: ['shipments'],

  // Personal
  familyExpenses: ['family-expenses'],
  personalExpenses: ['personal-expenses'],
  businessExpenses: ['business-expenses'],

  // Dashboard
  dashboard: ['dashboard'],
}

// INVALIDATION RULES — queryKeys.js file ke mutabiq
export const INVALIDATION_RULES = {
  inflow: ['inflows', 'inflow-logs', 'dashboard'],
  outflowExpense: ['outflows', 'expense-logs', 'dashboard'],
  outflowPayment: ['outflows', 'payment-logs', 'dashboard'],
  vendor: ['vendors'],
  investor: ['investors', 'payment-logs', 'dashboard'],
  lender: ['lenders', 'payment-logs', 'dashboard'],
}