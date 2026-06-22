export const employeeColumns = [
  { accessorKey: 'name', header: 'Employee Name' },
  { accessorKey: 'designation', header: 'Designation' },
  { accessorKey: 'salary', header: 'Salary (PKR)' },
  { accessorKey: 'status', header: 'Status' },
]

export const employeeFormFields = [
  { name: 'name', label: 'Employee Name', type: 'text', required: true },
  { name: 'designation', label: 'Designation', type: 'text', required: true },
  { name: 'contact', label: 'Contact Number', type: 'text' },
  { name: 'salary', label: 'Monthly Salary', type: 'number', required: true },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'On Leave', value: 'on_leave' },
      { label: 'Inactive', value: 'inactive' },
    ]},
]