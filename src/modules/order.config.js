export const orderColumns = [
  { accessorKey: 'orderNumber', header: 'Order #' },
  { accessorKey: 'customerName', header: 'Customer' },
  { accessorKey: 'amount', header: 'Amount (PKR)' },
  { accessorKey: 'orderDate', header: 'Order Date' },
  { accessorKey: 'status', header: 'Status' },
]

export const getOrderFormFields = (customers) => [
  { name: 'orderNumber', label: 'Order Number', type: 'text', required: true },

  { name: 'customerName', label: 'Customer', type: 'select', required: true,
    options: customers.map(c => ({ label: c.name, value: c.name })) },

  { name: 'amount', label: 'Order Amount', type: 'number', required: true },
  { name: 'orderDate', label: 'Order Date', type: 'date', required: true },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Pending', value: 'pending' },
      { label: 'Completed', value: 'completed' },
      { label: 'Cancelled', value: 'cancelled' },
    ]},
]