export const paymentMethodOptions = [
  { label: 'Easypaisa', value: 'Easypaisa' },
  { label: 'JazzCash', value: 'JazzCash' },
  { label: 'Cheque', value: 'Cheque' },
  { label: 'Bank', value: 'Bank' },
  { label: 'Cash', value: 'Cash' },
]

export const paymentMethodColumns = [
  {
    accessorKey: 'paymentMethod',
    header: 'Payment Method',
    cell: (info) => (
      <span className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary font-medium">
        {info.getValue()}
      </span>
    ),
  },
  {
    accessorKey: 'totalExpense',
    header: 'Total Expense',
    cell: (info) => `PKR ${new Intl.NumberFormat('en-PK').format(info.getValue())}`,
  },
  {
    accessorKey: 'description',
    header: 'Description',
    cell: (info) => info.getValue() || '—',
  },
]

export const paymentMethodFormFields = [
  { name: 'paymentMethod', label: 'Payment Method', type: 'select', options: paymentMethodOptions },
  { name: 'totalExpense', label: 'Total Expense', type: 'number' },
  { name: 'description', label: 'Description', type: 'textarea' },
]

// KPI cards: Total Amount, Cash Amount, Bank Amount
export const getPaymentMethodKpis = (data) => {
  const total = data.reduce((sum, r) => sum + Number(r.totalExpense || 0), 0)
  const cash = data
    .filter((r) => r.paymentMethod === 'Cash')
    .reduce((sum, r) => sum + Number(r.totalExpense || 0), 0)
  const bank = data
    .filter((r) => r.paymentMethod === 'Bank')
    .reduce((sum, r) => sum + Number(r.totalExpense || 0), 0)

  return [
    { label: 'Total Amount', value: total },
    { label: 'Cash Amount', value: cash },
    { label: 'Bank Amount', value: bank },
  ]
}

// Donut chart: % share per method (color order matches legend: Easypaisa, JazzCash, Cheque, Bank, Cash)
export const getPaymentMethodShare = (data) => {
  const totals = paymentMethodOptions.map((opt) => ({
    name: opt.value,
    value: data
      .filter((r) => r.paymentMethod === opt.value)
      .reduce((sum, r) => sum + Number(r.totalExpense || 0), 0),
  }))

  const grandTotal = totals.reduce((sum, t) => sum + t.value, 0)
  if (grandTotal === 0) return totals.map((t) => ({ ...t, percent: 0 }))

  return totals.map((t) => ({ ...t, percent: Math.round((t.value / grandTotal) * 100) }))
}