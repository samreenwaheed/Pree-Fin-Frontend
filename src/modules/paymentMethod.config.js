export const paymentMethodColumns = [
  { accessorKey: 'name', header: 'Payment Method' },
  { accessorKey: 'status', header: 'Status' },
]

export const paymentMethodFormFields = [
  { name: 'name', label: 'Method Name', type: 'text', required: true },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ]},
]