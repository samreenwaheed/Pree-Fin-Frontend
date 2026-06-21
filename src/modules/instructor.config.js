export const instructorColumns = [
  { accessorKey: 'name', header: 'Instructor Name' },
  { accessorKey: 'contact', header: 'Contact' },
  { accessorKey: 'specialization', header: 'Specialization' },
  { accessorKey: 'status', header: 'Status' },
]

export const instructorFormFields = [
  { name: 'name', label: 'Instructor Name', type: 'text', required: true },
  { name: 'contact', label: 'Contact Number', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'text' },
  { name: 'specialization', label: 'Specialization', type: 'text' },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ]},
]