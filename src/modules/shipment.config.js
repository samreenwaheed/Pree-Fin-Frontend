export const shipmentColumns = [
  { accessorKey: 'shipmentDate', header: 'Shipment Date' },
  { accessorKey: 'orderName', header: 'Order Name' },
  { accessorKey: 'vendorName', header: 'Vendor Name' },
  { accessorKey: 'amount', header: 'Amount' },
  { accessorKey: 'status', header: 'Status' },
]

export const shipmentFormFields = [
  { name: 'shipmentDate', label: 'Shipment Date', type: 'date', required: true },
  { name: 'orderName', label: 'Order Name', type: 'text', required: true },
  { name: 'vendorName', label: 'Vendor Name', type: 'text' },
  { name: 'amount', label: 'Amount', type: 'number' },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Delivered', value: 'Delivered' },
      { label: 'Shipped', value: 'Shipped' },
      { label: 'In Transit', value: 'In Transit' },
      { label: 'Processing', value: 'Processing' },
      { label: 'Pending', value: 'Pending' },
    ]},
]

export const getShipmentKpis = (data) => {
  const delivered = data.filter((r) => r.status === 'Delivered').length
  const pending = data.filter((r) => r.status === 'Pending').length
  return [
    { label: 'Total Shipments', value: data.length, isCount: true },
    { label: 'Delivered', value: delivered, isCount: true },
    { label: 'Pending', value: pending, isCount: true },
  ]
}

export const shipmentStatusData = [
  { name: 'Delivered', value: 85 },
  { name: 'Shipped', value: 4 },
  { name: 'In Transit', value: 4 },
  { name: 'Processing', value: 4 },
  { name: 'Pending', value: 2 },
  { name: 'Unknown', value: 1 },
]