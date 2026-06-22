export const customerColumns = [
  { accessorKey: 'name', header: 'Customer Name' },
  { accessorKey: 'contact', header: 'Contact' },
  { accessorKey: 'totalOrders', header: 'Total Orders' },
  { accessorKey: 'status', header: 'Status' },
]

export const customerFormFields = [
  { name: 'name', label: 'Customer Name', type: 'text', required: true },
  { name: 'contact', label: 'Contact Number', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'text' },
  { name: 'address', label: 'Address', type: 'text' },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ]},
]