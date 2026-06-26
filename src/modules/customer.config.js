export const customerColumns = [
  { accessorKey: 'customerName', header: 'Customer Name' },
  { accessorKey: 'companyName', header: 'Company Name' },
  { accessorKey: 'totalOrders', header: 'Total Orders' },
  { accessorKey: 'totalRevenue', header: 'Total Revenue' },
  { accessorKey: 'totalExpense', header: 'Total Expense' },
  { accessorKey: 'totalProfit', header: 'Total Profit' },
  { accessorKey: 'address', header: 'Address' },
  { accessorKey: 'phoneNo', header: 'Phone No.' },
  { accessorKey: 'status', header: 'Status' },
]

export const customerFormFields = [
  { name: 'customerName', label: 'Customer  Name', type: 'text', required: true },
  { name: 'companyName', label: 'Company Name', type: 'select',
    options: [
      { label: 'Company Name', value: '' },
      { label: 'Brite Store', value: 'Brite Store' },
      { label: 'Noor Collection', value: 'Noor Collection' },
      { label: 'Hassan Traders', value: 'Hassan Traders' },
      { label: 'Royal Botique', value: 'Royal Botique' },
      { label: 'Zain Collection', value: 'Zain Collection' },
    ]},
  { name: 'totalOrders', label: 'Total Orders', type: 'number' },
  { name: 'totalRevenue', label: 'Total Revenue', type: 'number' },
  { name: 'totalExpense', label: 'Total  Expense', type: 'number' },
  { name: 'totalProfit', label: 'Total Profit', type: 'number' },
  { name: 'address', label: 'Address', type: 'text' },
  { name: 'phoneNo', label: 'Phone No.', type: 'text' },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'Active' },
      { label: 'Inactive', value: 'Inactive' },
    ]},
]

export const companyNameFilterOptions = [
  { label: 'Company Name', value: '' },
  { label: 'Brite Store', value: 'Brite Store' },
  { label: 'Noor Collection', value: 'Noor Collection' },
  { label: 'Hassan Traders', value: 'Hassan Traders' },
  { label: 'Royal Botique', value: 'Royal Botique' },
  { label: 'Zain Collection', value: 'Zain Collection' },
]

export const customerStatusFilterOptions = [
  { label: 'Status', value: '' },
  { label: 'Active', value: 'Active' },
  { label: 'Inactive', value: 'Inactive' },
]

export const getCustomerKpis = (data) => {
  const revenue = data.reduce((sum, r) => sum + Number(r.totalRevenue || 0), 0)
  const expense = data.reduce((sum, r) => sum + Number(r.totalExpense || 0), 0)
  const profit = data.reduce((sum, r) => sum + Number(r.totalProfit || 0), 0)
  return [
    { label: 'Total Revenue', value: revenue },
    { label: 'Total Expenses', value: expense },
    { label: 'Total Profit', value: profit },
  ]
}

export const customerProfitVsExpense = [
  { customer: 'CRS-01', expense: 55, profit: 38 },
  { customer: 'CRS-01', expense: 48, profit: 22 },
  { customer: 'CRS-01', expense: 80, profit: 40 },
  { customer: 'CRS-01', expense: 60, profit: 46 },
  { customer: 'CRS-01', expense: 42, profit: 52 },
]

export const companyBreakdownData = [
  { name: 'Brite Store', value: 40 },
  { name: 'Noor Collection', value: 25 },
  { name: 'Hassan Traders', value: 20 },
  { name: 'Royal Botique', value: 10 },
  { name: 'Zain Collection', value: 5 },
]