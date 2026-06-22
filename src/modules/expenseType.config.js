export const expenseTypeColumns = [
  { accessorKey: 'name', header: 'Expense Type' },
  { accessorKey: 'status', header: 'Status' },
]

export const expenseTypeFormFields = [
  { name: 'name', label: 'Expense Type Name', type: 'text', required: true },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ]},
]