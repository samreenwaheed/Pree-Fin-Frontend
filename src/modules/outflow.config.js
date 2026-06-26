export const outflowColumns = [
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'amount', header: 'Amount' },
  { accessorKey: 'category', header: 'Category' },
  { accessorKey: 'type', header: 'Type' },
  { accessorKey: 'settlement', header: 'Settlement' },
  { accessorKey: 'paymentMethod', header: 'Payment Method' },
  { accessorKey: 'status', header: 'Status' },
]

export const outflowFormFields = [
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'amount', label: 'Amount', type: 'number', required: true },

  { name: 'category', label: 'Category', type: 'select', required: true,
    options: [
      { label: 'Shipping', value: 'Shipping' },
      { label: 'Business', value: 'Business' },
      { label: 'Order', value: 'Order' },
      { label: 'Vendor', value: 'Vendor' },
      { label: 'Employee', value: 'Employee' },
    ]},

  { name: 'type', label: 'Type', type: 'select', required: true,
    options: [
      { label: 'Payment', value: 'Payment' },
      { label: 'Expense', value: 'Expense' },
    ]},

  { name: 'settlement', label: 'Settlement', type: 'select',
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
    ]},

  // Conditional — Category: Order
  { name: 'orderName', label: 'Order Name', type: 'text',
    visibleWhen: { field: 'category', equals: 'Order' } },

  // Conditional — Category: Vendor
  { name: 'vendorName', label: 'Vendor Name', type: 'text',
    visibleWhen: { field: 'category', equals: 'Vendor' } },

  // Conditional — Category: Employee
  { name: 'employeeName', label: 'Employee Name', type: 'text',
    visibleWhen: { field: 'category', equals: 'Employee' } },

  // Conditional — Category: Business (Personal/Family expenses ka link)
  { name: 'personalExpenseType', label: 'Personal Expense Type', type: 'text',
    visibleWhen: { field: 'category', equals: 'Business' } },
  { name: 'businessExpenseType', label: 'Business Expense Type', type: 'text',
    visibleWhen: { field: 'category', equals: 'Business' } },
  { name: 'familyMemberName', label: 'Family Member Name', type: 'text',
    visibleWhen: { field: 'category', equals: 'Business' } },
]

export const outflowCategoryFilterOptions = [
  { label: 'Category Name', value: '' },
  { label: 'Shipping', value: 'Shipping' },
  { label: 'Business', value: 'Business' },
  { label: 'Order', value: 'Order' },
  { label: 'Vendor', value: 'Vendor' },
  { label: 'Employee', value: 'Employee' },
]

export const outflowSettlementFilterOptions = [
  { label: 'Settlement Type', value: '' },
  { label: 'Credit', value: 'Credit' },
  { label: 'Cash', value: 'Cash' },
  { label: 'Partial', value: 'Partial' },
]

export const getOutflowKpis = (data) => {
  const total = data.reduce((sum, r) => sum + Number(r.amount || 0), 0)
  return [
    { label: 'Total Outflow', value: total },
    { label: 'Payment Methods', value: 5 },
    { label: 'Total Categories', value: 5 },
  ]
}

export const outflowByCategoryData = [
  { name: 'Shipping', value: 10 },
  { name: 'Business', value: 30 },
  { name: 'Order', value: 25 },
  { name: 'Vendor', value: 17 },
  { name: 'Employee', value: 18 },
]

export const outflowByTypeData = [
  { name: 'Payment', value: 35 },
  { name: 'Expenses', value: 65 },
]

export const outflowInputTrend = [
  { month: 'Jan', totalOutflow: 30, businessExp: 22, personalExp: 12, personalExp2: 8 },
  { month: 'Feb', totalOutflow: 42, businessExp: 28, personalExp: 14, personalExp2: 9 },
  { month: 'Mar', totalOutflow: 55, businessExp: 32, personalExp: 16, personalExp2: 10 },
  { month: 'Apr', totalOutflow: 68, businessExp: 35, personalExp: 17, personalExp2: 11 },
  { month: 'May', totalOutflow: 78, businessExp: 38, personalExp: 18, personalExp2: 11 },
  { month: 'Jun', totalOutflow: 85, businessExp: 40, personalExp: 19, personalExp2: 12 },
  { month: 'Jul', totalOutflow: 90, businessExp: 41, personalExp: 19, personalExp2: 12 },
  { month: 'Aug', totalOutflow: 95, businessExp: 42, personalExp: 19, personalExp2: 13 },
  { month: 'Sep', totalOutflow: 96, businessExp: 42, personalExp: 20, personalExp2: 22 },
  { month: 'Oct', totalOutflow: 97, businessExp: 43, personalExp: 20, personalExp2: 14 },
  { month: 'Nov', totalOutflow: 98, businessExp: 43, personalExp: 20, personalExp2: 14 },
  { month: 'Dec', totalOutflow: 100, businessExp: 44, personalExp: 21, personalExp2: 14 },
]