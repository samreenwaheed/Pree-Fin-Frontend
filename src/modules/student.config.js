export const studentColumns = [
  { accessorKey: 'name', header: 'Student Name' },
  { accessorKey: 'contact', header: 'Contact' },
  { accessorKey: 'course', header: 'Enrolled Course' },
  { accessorKey: 'feeStatus', header: 'Fee Status' },
]

export const studentFormFields = [
  { name: 'name', label: 'Student Name', type: 'text', required: true },
  { name: 'contact', label: 'Contact Number', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'text' },
  { name: 'course', label: 'Enrolled Course', type: 'text' },
  { name: 'feeStatus', label: 'Fee Status', type: 'select',
    options: [
      { label: 'Paid', value: 'paid' },
      { label: 'Pending', value: 'pending' },
      { label: 'Overdue', value: 'overdue' },
    ]},
]