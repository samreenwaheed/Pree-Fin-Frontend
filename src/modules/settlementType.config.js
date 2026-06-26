export const settlementTypeColumns = [
  { accessorKey: 'settlementType', header: 'Settlement Type' },
  { accessorKey: 'description', header: 'Description' },
  { accessorKey: 'applicableTo', header: 'Applicable To' },
]

export const settlementTypeFormFields = [
  { name: 'settlementType', label: 'Settlement Type', type: 'select', required: true,
    options: [
      { label: 'Select Type', value: '' },
      { label: 'Credit', value: 'Credit' },
      { label: 'Paid Now', value: 'Paid Now' },
      { label: 'Partial Paid', value: 'Partial Paid' },
      { label: 'Advance Paid', value: 'Advance Paid' },
      { label: 'Adjusted', value: 'Adjusted' },
    ]},
  { name: 'description', label: 'Description', type: 'text', required: true },
  { name: 'applicableTo', label: 'Applicable To', type: 'select',
    options: [
      { label: 'Expense only', value: 'Expense only' },
      { label: 'Payment only', value: 'Payment only' },
      { label: 'Both', value: 'Both' },
    ]},
]