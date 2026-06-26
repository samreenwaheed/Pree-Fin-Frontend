export const familyExpenseColumns = [
  { accessorKey: 'familyMemberName', header: 'Family Member Name' },
  { accessorKey: 'totalExpense', header: 'Total Expense' },
  { accessorKey: 'contact', header: 'Contact' },
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'notes', header: 'Notes' },
]

export const familyExpenseFormFields = [
  { name: 'familyMemberName', label: 'Family-Member-Name', type: 'text', required: true },
  { name: 'totalExpense', label: 'Total Expense', type: 'number', required: true },
  { name: 'contact', label: 'Contact', type: 'text' },
  { name: 'date', label: 'Date', type: 'date' },
  { name: 'notes', label: 'Notes', type: 'text' },
]

export const getFamilyExpenseKpis = (data) => {
  const total = data.reduce((sum, r) => sum + Number(r.totalExpense || 0), 0)
  return [
    { label: 'Total Expenses', value: `PKR ${total.toLocaleString()}`, isRaw: true },
    { label: 'Largest Category', value: '40%', isRaw: true },
    { label: 'Lowest Category', value: '5%', isRaw: true },
  ]
}

export const familyExpenseTypeData = [
  { name: 'Shopping', value: 25 },
  { name: 'Clothing', value: 5 },
  { name: 'Health Care', value: 20 },
  { name: 'Education', value: 40 },
  { name: 'Food', value: 10 },
]

export const familyByCategoryData = [
  { name: 'Ahmad', value: 40 },
  { name: 'Mother', value: 20 },
  { name: 'Zara', value: 25 },
  { name: 'Fatima', value: 10 },
  { name: 'Brother', value: 5 },
]