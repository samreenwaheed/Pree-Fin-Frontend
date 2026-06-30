export const inflowFormFields = [
  { name: 'inflowType', label: 'Inflow Type', type: 'select', required: true,
    options: [
      { label: 'Order Revenue', value: 'Order Revenue' },
      { label: 'Course Fee', value: 'Course Fee' },
      { label: 'Investor', value: 'Investor' },
      { label: 'Lender', value: 'Lender' },
      { label: 'Owner Income', value: 'Owner Income' },
    ]},

  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'amount', label: 'Total Amount (PKR)', type: 'number', required: true },
  { name: 'paymentMethod', label: 'Payment Method', type: 'select',
    options: [
      { label: 'Cash', value: 'Cash' },
      { label: 'Bank Transfer', value: 'Bank Transfer' },
      { label: 'Card', value: 'Card' },
    ]},

  { name: 'ownerKeptAmount', label: 'Owner Kept Amount', type: 'number' },
  { name: 'businessAmount', label: 'Business Amount', type: 'number' },

  // Conditional fields — Order Revenue
  { name: 'customer', label: 'Customer', type: 'text',
    visibleWhen: { field: 'inflowType', equals: 'Order Revenue' } },

  // Conditional fields — Course Fee
  { name: 'student', label: 'Student', type: 'text',
    visibleWhen: { field: 'inflowType', equals: 'Course Fee' } },
  { name: 'course', label: 'Course', type: 'text',
    visibleWhen: { field: 'inflowType', equals: 'Course Fee' } },

  // Conditional fields — Investor
  { name: 'investorPercentage', label: 'Investor %', type: 'number',
    visibleWhen: { field: 'inflowType', equals: 'Investor' } },
  { name: 'returnDue', label: 'Return Due', type: 'number',
    visibleWhen: { field: 'inflowType', equals: 'Investor' } },

  // Conditional fields — Lender
  { name: 'dueDate', label: 'Due Date', type: 'date',
    visibleWhen: { field: 'inflowType', equals: 'Lender' } },

  // Conditional fields — Owner Income
  { name: 'incomeSource', label: 'Income Source', type: 'text',
    visibleWhen: { field: 'inflowType', equals: 'Owner Income' } },
]
export const getInflowKpis = (data) => {
  const total = data.reduce((sum, r) => sum + Number(r.amount || 0), 0)
  const business = data.reduce((sum, r) => sum + Number(r.businessAmount || 0), 0)
  const ownerKept = data.reduce((sum, r) => sum + Number(r.ownerKeptAmount || 0), 0)

  return [
    { label: 'Total Inflow', value: total },
    { label: 'Business Amount', value: business },
    { label: 'Owner Kept Amount', value: ownerKept },
  ]
}

export const getInflowTypeChartData = (data) => {
  const counts = {}
  data.forEach((r) => {
    // inflowType ya sourceType — jo bhi available ho use karo
    const type = (r.inflowType || r.sourceType || 'Unknown').trim()
    counts[type] = (counts[type] || 0) + Number(r.amount || 0)
  })
  return Object.entries(counts).map(([name, value]) => ({ name, value }))
}