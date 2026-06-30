export const lenderColumns = [
  { accessorKey: 'lenderId', header: 'Lender ID' },
  { accessorKey: 'lenderName', header: 'Lender Name' },
  { accessorKey: 'loanAmount', header: 'Loan Amount' },
  { accessorKey: 'businessAmount', header: 'Business Amount' },
  { accessorKey: 'remainingAmount', header: 'Remaining Amount' },
  { accessorKey: 'status', header: 'Status' },
]

export const lenderFormFields = [
  { name: 'lenderId', label: 'Lender ID', type: 'text', required: true },
  { name: 'lenderName', label: 'Lender Name', type: 'text', required: true },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'loanAmount', label: 'Loan Amount', type: 'number', required: true },
  { name: 'addedToBusiness', label: 'Added To Business', type: 'select',
    options: [
      { label: 'Yes', value: 'Yes' },
      { label: 'No', value: 'No' },
    ]},
  { name: 'businessAmount', label: 'Business Amount', type: 'number' },
  { name: 'ownerKeptAmount', label: 'Owner Kept Amount', type: 'number' },
  { name: 'remainingAmount', label: 'Remaining Amount', type: 'number' },
  { name: 'dueDate', label: 'Due Date', type: 'date' },
  { name: 'responsibility', label: 'Responsibility', type: 'select',
    options: [
      { label: 'Business', value: 'Business' },
      { label: 'Owner Personal', value: 'Owner Personal' },
    ]},
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'Active' },
      { label: 'Pending', value: 'Pending' },
      { label: 'Closed', value: 'Closed' },
    ]},
]

export const getLenderKpis = (data) => {
  const loanAmount = data.reduce((sum, r) => sum + Number(r.loanAmount || 0), 0)
  const pendingAmount = data.reduce((sum, r) => sum + Number(r.remainingAmount || 0), 0)
  return [
    { label: 'Loan Amount', value: loanAmount },
    { label: 'Pending Amount', value: pendingAmount },
    { label: 'Total Lender', value: data.length },
  ]
}

export const loanBalanceOverTime = [
  { month: 'Jan', balance: 30000 }, { month: 'Feb', balance: 27000 },
  { month: 'Mar', balance: 24000 }, { month: 'Apr', balance: 20000 },
  { month: 'May', balance: 16000 }, { month: 'Jun', balance: 12000 },
  { month: 'Jul', balance: 8000 }, { month: 'Aug', balance: 5000 },
  { month: 'Sep', balance: 3000 }, { month: 'Oct', balance: 3000 },
  { month: 'Nov', balance: 3000 }, { month: 'Dec', balance: 4000 },
]

export const loanBreakdownByType = [
  { name: 'Owner', value: 10 },
  { name: 'Orders', value: 15 },
  { name: 'Investor', value: 30 },
  { name: 'Lender', value: 40 },
  { name: 'Courses', value: 5 },
]