export const shipmentColumns = [
  { accessorKey: 'orderNumber', header: 'Order #' },
  { accessorKey: 'destination', header: 'Destination' },
  { accessorKey: 'courier', header: 'Courier' },
  { accessorKey: 'status', header: 'Status' },
]

export const shipmentFormFields = [
  { name: 'orderNumber', label: 'Order Number', type: 'text', required: true },
  { name: 'destination', label: 'Destination', type: 'text', required: true },
  { name: 'courier', label: 'Courier Service', type: 'text' },
  { name: 'status', label: 'Shipment Status', type: 'select',
    options: [
      { label: 'Pending', value: 'pending' },
      { label: 'In Transit', value: 'in_transit' },
      { label: 'Delivered', value: 'delivered' },
    ]},
]