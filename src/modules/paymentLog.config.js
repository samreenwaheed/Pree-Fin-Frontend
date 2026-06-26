export const paymentLogColumns = [
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'amount', header: 'Amount' },
  { accessorKey: 'paymentMethod', header: 'Payment Method' },
  { accessorKey: 'vendorName', header: 'Vendor Name' },
  { accessorKey: 'orderName', header: 'Order Name' },
]

export const paymentLogFormFields = [
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'amount', label: 'Amount', type: 'number', required: true },
  { name: 'paymentMethod', label: 'Payment Method', type: 'select', required: true,
    options: [
      { label: 'Card', value: 'Card' },
      { label: 'Bank', value: 'Bank' },
      { label: 'Cash', value: 'Cash' },
      { label: 'JazzCash', value: 'JazzCash' },
      { label: 'Cheque', value: 'Cheque' },
    ]},
  { name: 'vendorName', label: 'Vendor Name', type: 'text' },
  { name: 'orderName', label: 'Order Name', type: 'text' },
]

export const paymentMethodFilterOptions = [
  { label: 'Payment Methods', value: '' },
  { label: 'Card', value: 'Card' },
  { label: 'Bank', value: 'Bank' },
  { label: 'Cash', value: 'Cash' },
  { label: 'JazzCash', value: 'JazzCash' },
  { label: 'Cheque', value: 'Cheque' },
]

export const getPaymentLogKpis = (data) => {
  const total = data.reduce((sum, r) => sum + Number(r.amount || 0), 0)
  return [
    { label: 'Payment Methods', value: '5', sub: null },
    { label: 'Most Used', value: 'CARD', sub: '45% of transactions' },
    { label: 'Total Payments', value: `PKR ${total.toLocaleString()}`, sub: null },
  ]
}

export const transactionShareByMethod = [
  { name: 'Card', value: 45 },
  { name: 'JazzCash', value: 25 },
  { name: 'Bank', value: 20 },
  { name: 'Cash', value: 5 },
  { name: 'Cheque', value: 5 },
]

export const methodVolumeMonthly = [
  { month: 'Jan', card: 30000, bank: 12000, cheque: 5000 },
  { month: 'Feb', card: 28000, bank: 14000, cheque: 6000 },
  { month: 'Mar', card: 33000, bank: 20000, cheque: 7000 },
  { month: 'Apr', card: 32000, bank: 18000, cheque: 9000 },
  { month: 'May', card: 38000, bank: 22000, cheque: 10000 },
]