export const orderColumns = [
  { accessorKey: 'orderNumber', header: 'Order #' },
  { accessorKey: 'customerName', header: 'Customer' },
  { accessorKey: 'amount', header: 'Amount (PKR)' },
  { accessorKey: 'orderDate', header: 'Order Date' },
  { accessorKey: 'status', header: 'Status' },
]

export const orderFormFields = [
  { name: 'orderNumber', label: 'Order Number', type: 'text', required: true },
  { name: 'customerName', label: 'Customer Name', type: 'text', required: true },
  { name: 'amount', label: 'Order Amount', type: 'number', required: true },
  { name: 'orderDate', label: 'Order Date', type: 'date', required: true },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Pending', value: 'pending' },
      { label: 'Completed', value: 'completed' },
      { label: 'Cancelled', value: 'cancelled' },
    ]},
]