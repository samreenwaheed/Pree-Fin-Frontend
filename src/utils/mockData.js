export const dashboardMock = {
  kpis: {
    totalInflow:  5000000,
    totalOutflow: 2300000,
    businessCash: 1800000,
    ownerCash:     900000,
    revenue:      4200000,
    expenses:     2100000,
    profit:       2100000,
  },
  monthly: [
    { month: 'Jan', inflow: 800000, outflow: 400000 },
    { month: 'Feb', inflow: 950000, outflow: 520000 },
    { month: 'Mar', inflow: 720000, outflow: 380000 },
    { month: 'Apr', inflow: 1100000, outflow: 600000 },
    { month: 'May', inflow: 930000, outflow: 450000 },
  ],
  expenseBreakdown: [
    { name: 'Salaries', value: 900000 },
    { name: 'Rent', value: 400000 },
    { name: 'Marketing', value: 350000 },
    { name: 'Utilities', value: 250000 },
    { name: 'Other', value: 200000 },
  ],
  profitTrend: [
    { month: 'Jan', profit: 400000 },
    { month: 'Feb', profit: 430000 },
    { month: 'Mar', profit: 340000 },
    { month: 'Apr', profit: 500000 },
    { month: 'May', profit: 480000 },
  ],
}