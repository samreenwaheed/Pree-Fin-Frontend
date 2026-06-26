export const employeeColumns = [
  { accessorKey: 'employeeName', header: 'Employee Name' },
  { accessorKey: 'rollType', header: 'Roll Type' },
  { accessorKey: 'payroll', header: 'Payroll' },
  { accessorKey: 'payDate', header: 'Pay Date' },
  { accessorKey: 'status', header: 'Status' },
  { accessorKey: 'paymentMethod', header: 'Payment Method' },
]

export const employeeFormFields = [
  { name: 'employeeName', label: 'Employee  Name', type: 'text', required: true },
  { name: 'rollType', label: 'Roll Type', type: 'select', required: true,
    options: [
      { label: 'All Service Types', value: '' },
      { label: 'Sales Offer', value: 'Sales Offer' },
      { label: 'Office Assistant', value: 'Office Assistant' },
      { label: 'Delivery Support', value: 'Delivery Support' },
      { label: 'Customer support', value: 'Customer support' },
      { label: 'Accountant', value: 'Accountant' },
    ]},
  { name: 'payroll', label: 'Payroll', type: 'number', required: true },
  { name: 'payDate', label: 'Pay  Date', type: 'date' },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'Active' },
      { label: 'Inactive', value: 'Inactive' },
    ]},
  { name: 'paymentMethod', label: 'Payment Method', type: 'select',
    options: [
      { label: 'Payment Methods', value: '' },
      { label: 'Cash', value: 'Cash' },
      { label: 'Cheque', value: 'Cheque' },
      { label: 'Bank Transfer', value: 'Bank Transfer' },
    ]},
]

export const rollTypeFilterOptions = [
  { label: 'All Roll Types', value: '' },
  { label: 'Sales Offer', value: 'Sales Offer' },
  { label: 'Office Assistant', value: 'Office Assistant' },
  { label: 'Delivery Support', value: 'Delivery Support' },
  { label: 'Customer support', value: 'Customer support' },
  { label: 'Accountant', value: 'Accountant' },
]

export const employeeStatusFilterOptions = [
  { label: 'Status', value: '' },
  { label: 'Active', value: 'Active' },
  { label: 'Inactive', value: 'Inactive' },
]

export const getEmployeeKpis = (data) => {
  const totalSalary = data.reduce((sum, r) => sum + Number(r.payroll || 0), 0)
  return [
    { label: 'Total Employees', value: data.length, isCount: true },
    { label: 'Total Salary', value: totalSalary, isCount: false },
    { label: 'Total Expenses', value: totalSalary, isCount: false },
  ]
}

export const employeePaymentMethodData = [
  { name: 'Cash', value: 20 },
  { name: 'Cheque', value: 50 },
  { name: 'Bank Transfer', value: 30 },
]

export const employeeByRollTypeData = [
  { name: 'Sales Offer', value: 40 },
  { name: 'Office Assistant', value: 20 },
  { name: 'Delivery Support', value: 25 },
  { name: 'Customer support', value: 10 },
  { name: 'Accountant', value: 5 },
]