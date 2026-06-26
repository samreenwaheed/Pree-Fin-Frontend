export const personalExpenseColumns = [
  { accessorKey: 'personalExpenseType', header: 'Personal Expense Type' },
  { accessorKey: 'totalExpense', header: 'Total Expense' },
  { accessorKey: 'description', header: 'Description' },
  { accessorKey: 'date', header: 'Date' },
]

export const personalExpenseFormFields = [
  { name: 'personalExpenseType', label: 'Personal Expense Type', type: 'select', required: true,
    options: [
      { label: 'TYPES', value: '' },
      { label: 'Grocery', value: 'Grocery' },
      { label: 'Fuel', value: 'Fuel' },
      { label: 'Medical', value: 'Medical' },
      { label: 'Education', value: 'Education' },
      { label: 'Mobile Bill', value: 'Mobile Bill' },
    ]},
  { name: 'totalExpense', label: 'Total Expense', type: 'number', required: true },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'date', label: 'Date', type: 'date' },
]

export const personalExpenseTypeFilterOptions = [
  { label: 'TYPES', value: '' },
  { label: 'Grocery', value: 'Grocery' },
  { label: 'Fuel', value: 'Fuel' },
  { label: 'Medical', value: 'Medical' },
  { label: 'Education', value: 'Education' },
  { label: 'Mobile Bill', value: 'Mobile Bill' },
]

export const getPersonalExpenseKpis = (data) => {
  const total = data.reduce((sum, r) => sum + Number(r.totalExpense || 0), 0)

  // Group by type and sum
  const grouped = {}
  data.forEach((r) => {
    const t = r.personalExpenseType || 'Other'
    grouped[t] = (grouped[t] || 0) + Number(r.totalExpense || 0)
  })
  const entries = Object.entries(grouped)

  let highestLabel = 'Education'
  let highestVal = 4000
  let lowestLabel = 'Medical'
  let lowestVal = 2000

  if (entries.length > 0) {
    const sorted = entries.sort((a, b) => b[1] - a[1])
    highestLabel = sorted[0][0]
    highestVal = sorted[0][1]
    lowestLabel = sorted[sorted.length - 1][0]
    lowestVal = sorted[sorted.length - 1][1]
  }

  return [
    { label: 'Total Expenses', value: total, sub: null },
    { label: 'Highest Expenses', value: highestVal, sub: highestLabel },
    { label: 'Lowest Expenses', value: lowestVal, sub: lowestLabel },
  ]
}

export const personalExpenseBreakdown = [
  { name: 'Grocery', value: 10 },
  { name: 'Fuel', value: 15 },
  { name: 'Medical', value: 20 },
  { name: 'Education', value: 30 },
  { name: 'Mobile Bill', value: 25 },
]