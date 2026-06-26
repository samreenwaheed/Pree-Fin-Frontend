export const expenseLogColumns = [
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'amount', header: 'Amount' },
  { accessorKey: 'category', header: 'Category' },
  { accessorKey: 'settlement', header: 'Settlement' },
  { accessorKey: 'paymentMethod', header: 'Payment Method' },
  { accessorKey: 'orderName', header: 'Order Name' },
  { accessorKey: 'vendorName', header: 'Vendor Name' },
  { accessorKey: 'employeeName', header: 'Employee Name' },
  { accessorKey: 'personalExpenseType', header: 'Personal Expense Type' },
  { accessorKey: 'businessExpenseType', header: 'Business Expense Type' },
  { accessorKey: 'familyMemberName', header: 'Family Member Name' },
]

export const expenseLogFormFields = [
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'amount', label: 'Amount', type: 'number', required: true },
  { name: 'category', label: 'Category', type: 'select', required: true,
    options: [
      { label: 'Business', value: 'Business' },
      { label: 'Family', value: 'Family' },
      { label: 'Personal', value: 'Personal' },
      { label: 'Order', value: 'Order' },
      { label: 'Vendor', value: 'Vendor' },
      { label: 'Employee', value: 'Employee' },
    ]},
  { name: 'settlement', label: 'Sattlement', type: 'select',
    options: [
      { label: 'Credit', value: 'Credit' },
      { label: 'Cash', value: 'Cash' },
      { label: 'Partial', value: 'Partial' },
    ]},
  { name: 'paymentMethod', label: 'Payment Method', type: 'select',
    options: [
      { label: 'Cash', value: 'Cash' },
      { label: 'Bank Transfer', value: 'Bank Transfer' },
      { label: 'Card', value: 'Card' },
      { label: 'JazzCash', value: 'JazzCash' },
      { label: 'Cheque', value: 'Cheque' },
    ]},
  { name: 'orderName', label: 'Order Name', type: 'text' },
  { name: 'vendorName', label: 'Vender Name', type: 'text' },
  { name: 'employeeName', label: 'Employee Name', type: 'text' },
  { name: 'personalExpenseType', label: 'Personal Expense Type', type: 'text' },
  { name: 'businessExpenseType', label: 'Business Expense Type', type: 'text' },
  { name: 'familyMemberName', label: 'Family Member Name', type: 'text' },
]

export const expenseCategoryFilterOptions = [
  { label: 'Category Name', value: '' },
  { label: 'Business', value: 'Business' },
  { label: 'Family', value: 'Family' },
  { label: 'Personal', value: 'Personal' },
  { label: 'Order', value: 'Order' },
  { label: 'Vendor', value: 'Vendor' },
  { label: 'Employee', value: 'Employee' },
]

export const expenseStatusFilterOptions = [
  { label: 'Status', value: '' },
  { label: 'Credit', value: 'Credit' },
  { label: 'Cash', value: 'Cash' },
  { label: 'Partial', value: 'Partial' },
]

export const getExpenseLogKpis = (data) => {
  const total = data.reduce((sum, r) => sum + Number(r.amount || 0), 0)
  const credit = data
    .filter((r) => r.settlement === 'Credit')
    .reduce((sum, r) => sum + Number(r.amount || 0), 0)
  const paid = total - credit
  return [
    { label: 'Total Expenses', value: total },
    { label: 'Credit', value: credit },
    { label: 'Paid Now', value: paid },
  ]
}

export const expenseTypeSplitData = [
  { name: 'Business', value: 58 },
  { name: 'Family', value: 26 },
  { name: 'Personal', value: 16 },
]

export const expenseMonthlyTrend = [
  { month: 'Jan', business: 3000, family: 1500, personal: 800 },
  { month: 'Feb', business: 3200, family: 1400, personal: 700 },
  { month: 'Mar', business: 3500, family: 1600, personal: 600 },
  { month: 'Apr', business: 3300, family: 1800, personal: 700 },
  { month: 'May', business: 3600, family: 1700, personal: 800 },
]