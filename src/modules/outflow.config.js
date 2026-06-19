export const outflowFormFields = [
  { name: 'outflowType', label: 'Outflow Type', type: 'select', required: true,
    options: [
      { label: 'Expense', value: 'Expense' },
      { label: 'Payment', value: 'Payment' },
    ]},

  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'amount', label: 'Amount (PKR)', type: 'number', required: true },
  { name: 'paymentMethod', label: 'Payment Method', type: 'select',
    options: [
      { label: 'Cash', value: 'Cash' },
      { label: 'Bank Transfer', value: 'Bank Transfer' },
    ]},

  // Expense branch — only shows when outflowType = Expense
  { name: 'expenseCategory', label: 'Expense Category', type: 'select',
    options: [
      { label: 'Salaries', value: 'Salaries' },
      { label: 'Rent', value: 'Rent' },
      { label: 'Marketing', value: 'Marketing' },
      { label: 'Utilities', value: 'Utilities' },
    ],
    visibleWhen: { field: 'outflowType', equals: 'Expense' } },

  // Payment branch — only shows when outflowType = Payment
  { name: 'payeeType', label: 'Pay To', type: 'select',
    options: [
      { label: 'Vendor', value: 'Vendor' },
      { label: 'Investor', value: 'Investor' },
      { label: 'Lender', value: 'Lender' },
    ],
    visibleWhen: { field: 'outflowType', equals: 'Payment' } },
  { name: 'payeeName', label: 'Payee Name', type: 'text',
    visibleWhen: { field: 'outflowType', equals: 'Payment' } },
]