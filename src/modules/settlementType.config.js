export const settlementTypeColumns = [
  { accessorKey: 'name', header: 'Settlement Type' },
  { accessorKey: 'status', header: 'Status' },
]

export const settlementTypeFormFields = [
  { name: 'name', label: 'Settlement Type Name', type: 'text', required: true },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ]},
]