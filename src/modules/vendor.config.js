export const vendorColumns = [
  { accessorKey: 'vendorName', header: 'Vendor Name' },
  { accessorKey: 'orderName', header: 'Order Name' },
  { accessorKey: 'serviceType', header: 'Service Type' },
  { accessorKey: 'openingPayableBalance', header: 'Opening Payable Balance' },
  { accessorKey: 'totalPayable', header: 'Total Payable' },
  { accessorKey: 'totalPaid', header: 'Total Paid' },
  { accessorKey: 'remainingBalance', header: 'Remaining Balance' },
  { accessorKey: 'address', header: 'Address' },
  { accessorKey: 'contact', header: 'Contact' },
]

export const vendorFormFields = [
  { name: 'vendorName', label: 'Vender Name', type: 'text', required: true },
  { name: 'orderName', label: 'Order Name', type: 'text' },
  { name: 'serviceType', label: 'Service Type', type: 'select',
    options: [
      { label: 'All service Type', value: '' },
      { label: 'Raw Material', value: 'Raw Material' },
      { label: 'Packaging', value: 'Packaging' },
      { label: 'Logistics', value: 'Logistics' },
      { label: 'Maintenance', value: 'Maintenance' },
      { label: 'IT Services', value: 'IT Services' },
    ]},
  { name: 'openingPayableBalance', label: 'Opening Payable Balance', type: 'number' },
  { name: 'totalPayable', label: 'Total Payable', type: 'number', required: true },
  { name: 'totalPaid', label: 'Total  Paid', type: 'number' },
  { name: 'remainingBalance', label: 'Remaining Balance', type: 'number' },
  { name: 'address', label: 'Address', type: 'text' },
  { name: 'contact', label: 'Contact', type: 'text' },
]

export const serviceTypeFilterOptions = [
  { label: 'All Slary Types', value: '' },
  { label: 'Raw Material', value: 'Raw Material' },
  { label: 'Packaging', value: 'Packaging' },
  { label: 'Logistics', value: 'Logistics' },
  { label: 'Maintenance', value: 'Maintenance' },
  { label: 'IT Services', value: 'IT Services' },
]

export const getVendorKpis = (data) => {
  const totalPayable = data.reduce((sum, r) => sum + Number(r.totalPayable || 0), 0)
  const totalPaid = data.reduce((sum, r) => sum + Number(r.totalPaid || 0), 0)
  const remaining = data.reduce((sum, r) => sum + Number(r.remainingBalance || 0), 0)
  return [
    { label: 'Total Payable', value: totalPayable },
    { label: 'Total Paid', value: totalPaid },
    { label: 'Remaining Balance', value: remaining },
  ]
}

export const vendorPaymentTrends = [
  { month: 'Jan', payables: 1000, paids: 800 },
  { month: 'Feb', payables: 1800, paids: 1200 },
  { month: 'Mar', payables: 2600, paids: 1800 },
  { month: 'Apr', payables: 3200, paids: 2200 },
  { month: 'May', payables: 4000, paids: 2600 },
  { month: 'Jun', payables: 4800, paids: 3000 },
]

export const vendorBalanceBreakdown = [
  { name: 'Total Paid', value: 60 },
  { name: 'Remaining Balance', value: 35 },
  { name: 'Opening Balance', value: 5 },
]