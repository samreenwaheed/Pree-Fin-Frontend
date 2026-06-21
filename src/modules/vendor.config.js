export const vendorColumns = [
  { accessorKey: 'name', header: 'Vendor Name' },
  { accessorKey: 'contact', header: 'Contact' },
  { accessorKey: 'totalDue', header: 'Total Due (PKR)' },
  { accessorKey: 'status', header: 'Status' },
]

export const vendorFormFields = [
  { name: 'name', label: 'Vendor Name', type: 'text', required: true },
  { name: 'contact', label: 'Contact Number', type: 'text', required: true },
  { name: 'totalDue', label: 'Total Due', type: 'number' },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ]},
]