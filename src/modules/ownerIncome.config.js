export const ownerIncomeColumns = [
  { accessorKey: 'incomeId', header: 'Income ID' },
  { accessorKey: 'incomeType', header: 'Income Type' },
  { accessorKey: 'sourceName', header: 'Source Name' },
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'amount', header: 'Amount' },
  { accessorKey: 'addedToBusiness', header: 'Added To Business' },
  { accessorKey: 'ownerKeptAmount', header: 'Owner Kept Amount' },
  { accessorKey: 'businessAmount', header: 'Business Amount' },
]

export const ownerIncomeFormFields = [
  { name: 'incomeId', label: 'Income ID', type: 'text', required: true },
  { name: 'incomeType', label: 'Income Type', type: 'select', required: true,
    options: [
      { label: 'Freelancing', value: 'Freelancing' },
      { label: 'Stock Profit', value: 'Stock Profit' },
      { label: 'Owner Savings', value: 'Owner Savings' },
      { label: 'Rental Income', value: 'Rental Income' },
      { label: 'YouTube Income', value: 'YouTube Income' },
    ]},
  { name: 'sourceName', label: 'Source Name', type: 'text', required: true },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'amount', label: 'Amount', type: 'number', required: true },
  { name: 'addedToBusiness', label: 'Added To Business', type: 'select',
    options: [{ label: 'Yes', value: 'Yes' }, { label: 'No', value: 'No' }] },
  { name: 'ownerKeptAmount', label: 'Owner Kept Amount', type: 'number' },
  { name: 'businessAmount', label: 'Business Amount', type: 'number' },
  { name: 'notes', label: 'Notes', type: 'text' },
]

export const getOwnerIncomeKpis = (data) => {
  const loanAmount = data.reduce((sum, r) => sum + Number(r.amount || 0), 0)
  const businessAmount = data.reduce((sum, r) => sum + Number(r.businessAmount || 0), 0)
  const ownerKeptAmount = data.reduce((sum, r) => sum + Number(r.ownerKeptAmount || 0), 0)
  return [
    { label: 'Loan Amount', value: loanAmount },
    { label: 'Business Amount', value: businessAmount },
    { label: 'Owner Kept Amount', value: ownerKeptAmount },
  ]
}

export const incomeByTypeData = [
  { name: 'Freelancing', value: 40 },
  { name: 'Stock Profit', value: 30 },
  { name: 'Owner Savings', value: 15 },
  { name: 'Rental Income', value: 5 },
  { name: 'YouTube Income', value: 10 },
]

export const ownerKeptVsBusinessData = [
  { name: 'Added To Business', value: 40 },
  { name: 'Owner Kept Amount', value: 60 },
]