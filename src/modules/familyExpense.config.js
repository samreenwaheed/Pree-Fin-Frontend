export const familyExpenseColumns = [
  { accessorKey: 'category', header: 'Category' },
  { accessorKey: 'amount', header: 'Amount (PKR)' },
  { accessorKey: 'date', header: 'Date' },
]

export const familyExpenseFormFields = [
  { name: 'category', label: 'Category', type: 'text', required: true },
  { name: 'amount', label: 'Amount', type: 'number', required: true },
  { name: 'date', label: 'Date', type: 'date', required: true },
]