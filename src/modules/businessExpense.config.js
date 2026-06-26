
export const businessExpenseColumns = [
  { accessorKey: 'businessExpenseType', header: 'Business Expense Type' },
  { accessorKey: 'totalExpense', header: 'Total Expense' },
  { accessorKey: 'description', header: 'Description' },
]

export const businessExpenseFormFields = [
  { name: 'businessExpenseType', label: 'Business  Expense Type', type: 'select', required: true,
    options: [
      { label: 'Type', value: '' },
      { label: 'Marketing', value: 'Marketing' },
      { label: 'Packing', value: 'Packing' },
      { label: 'Delivery', value: 'Delivery' },
      { label: 'Office Rent', value: 'Office Rent' },
      { label: 'Utilities', value: 'Utilities' },
    ]},
  { name: 'totalExpense', label: 'Total Expense', type: 'number', required: true },
  { name: 'description', label: 'Description', type: 'textarea' },
]

export const getBusinessExpenseKpis = (data) => {
  const total = data.reduce((sum, r) => sum + Number(r.totalExpense || 0), 0)
  const largest = data.length > 0
    ? Math.max(...data.map((r) => Number(r.totalExpense || 0)))
    : 0
  return [
    { label: 'Total Business Expenses', value: total },
    { label: 'Largest Category', value: largest },
  ]
}

export const businessExpenseTypeData = [
  { name: 'Marketing', value: 20 },
  { name: 'Packing', value: 10 },
  { name: 'Delivery', value: 25 },
  { name: 'Office Rent', value: 30 },
  { name: 'Utilities', value: 15 },
]