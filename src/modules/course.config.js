export const courseColumns = [
  { accessorKey: 'name', header: 'Course Name' },
  { accessorKey: 'duration', header: 'Duration' },
  { accessorKey: 'fee', header: 'Fee (PKR)' },
  { accessorKey: 'status', header: 'Status' },
]

export const courseFormFields = [
  { name: 'name', label: 'Course Name', type: 'text', required: true },
  { name: 'duration', label: 'Duration (e.g. 3 months)', type: 'text' },
  { name: 'fee', label: 'Course Fee', type: 'number', required: true },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ]},
]