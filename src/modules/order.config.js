export const orderColumns = [
  { accessorKey: 'orderName', header: 'Order Name' },
  { accessorKey: 'customerName', header: 'Customer Name' },
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'quantity', header: 'Quantity' },
  { accessorKey: 'revenue', header: 'Revenue' },
  { accessorKey: 'discount', header: 'Discount' },
  { accessorKey: 'expense', header: 'Expense' },
  { accessorKey: 'profit', header: 'Profit' },
  { accessorKey: 'status', header: 'Status' },
]

export const getOrderFormFields = (customers = []) => [
  { name: 'orderName', label: 'Order Name', type: 'text', required: true },
  { name: 'customerName', label: 'Customer Name', type: 'select', required: true,
    options: customers.length > 0
      ? customers.map((c) => ({ label: c.name, value: c.name }))
      : [
          { label: 'Zain Traders', value: 'Zain Traders' },
          { label: 'Bilal Hardware', value: 'Bilal Hardware' },
        ]},
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'quantity', label: 'Quantity', type: 'number' },
  { name: 'revenue', label: 'Revenue', type: 'number' },
  { name: 'discount', label: 'Discount', type: 'number' },
  { name: 'expense', label: 'Expense', type: 'number' },
  { name: 'profit', label: 'Profit', type: 'number' },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Pending', value: 'Pending' },
      { label: 'Completed', value: 'Completed' },
      { label: 'Cancelled', value: 'Cancelled' },
    ]},
]

export const orderStatusFilterOptions = [
  { label: 'status', value: '' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Completed', value: 'Completed' },
  { label: 'Cancelled', value: 'Cancelled' },
]

export const getOrderKpis = (data) => {
  const revenue = data.reduce((sum, r) => sum + Number(r.revenue || 0), 0)
  const expense = data.reduce((sum, r) => sum + Number(r.expense || 0), 0)
  const profit = data.reduce((sum, r) => sum + Number(r.profit || 0), 0)
  return [
    { label: 'Total Revenue', value: revenue },
    { label: 'Total Expenses', value: expense },
    { label: 'Total Profit', value: profit },
  ]
}

export const orderProfitVsExpense = [
  { order: 'ORD-01', expense: 40, profit: 60 },
  { order: 'ORD-02', expense: 55, profit: 75 },
  { order: 'ORD-03', expense: 45, profit: 80 },
  { order: 'ORD-04', expense: 35, profit: 65 },
  { order: 'ORD-05', expense: 50, profit: 78 },
]

export const inflowByTypesData = [
  { name: 'Investor', value: 33 },
  { name: 'Lender', value: 20 },
  { name: 'Owner', value: 15 },
  { name: 'Orders', value: 22 },
  { name: 'Courses', value: 10 },
]