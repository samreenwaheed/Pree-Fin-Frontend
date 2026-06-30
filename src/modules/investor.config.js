export const investorColumns = [
  { accessorKey: 'investorId', header: 'Investor ID' },
  { accessorKey: 'investorName', header: 'Investor Name' },
  { accessorKey: 'investedAmount', header: 'Amount Invested' },
  { accessorKey: 'remainingPayable', header: 'Remaining Payable' },
  { accessorKey: 'status', header: 'Status' },
]

export const investorFormFields = [
  { name: 'investorId', label: 'Investor ID', type: 'text', required: true },
  { name: 'investorName', label: 'Investor Name', type: 'text', required: true },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'investedAmount', label: 'Amount Invested', type: 'number', required: true },
  { name: 'percentage', label: 'Investor %', type: 'number' },
  { name: 'returnDue', label: 'Return Due', type: 'number' },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'Active' },
      { label: 'Closed', value: 'Closed' },
    ]},
  { name: 'notes', label: 'Notes', type: 'text' },
]

export const getInvestorKpis = (data) => {
  const totalInvestors = data.length
  const totalInvestment = data.reduce((sum, r) => sum + Number(r.investedAmount || 0), 0)
  const remainingPayables = data.reduce((sum, r) => sum + Number(r.remainingPayable || 0), 0)
  return [
    { label: 'Total Investor', value: totalInvestors },
    { label: 'Total Investment', value: totalInvestment },
    { label: 'Remaining Payables', value: remainingPayables },
  ]
}

export const investorGrowthTrend = [
  { month: 'Jan', count: 60 }, { month: 'Feb', count: 64 },
  { month: 'Mar', count: 67 }, { month: 'Apr', count: 69 },
  { month: 'May', count: 71 }, { month: 'Jun', count: 73 },
  { month: 'Jul', count: 75 }, { month: 'Aug', count: 77 },
  { month: 'Sep', count: 79 }, { month: 'Oct', count: 81 },
  { month: 'Nov', count: 82 }, { month: 'Dec', count: 84 },
]

export const investmentByTypeData = [
  { name: 'Owner', value: 25 },
  { name: 'Lender', value: 30 },
  { name: 'Courses', value: 20 },
  { name: 'Orders', value: 10 },
  { name: 'Investor', value: 15 },
]

export const investorStatusData = [
  { name: 'Active', value: 79 },
  { name: 'Inactive', value: 21 },
]