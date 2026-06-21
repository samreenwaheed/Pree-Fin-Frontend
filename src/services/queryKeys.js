// CACHE INVALIDATION MAP
// Jab koi form submit ho, neeche di gayi queries ko invalidate (refresh) karna hai

// Inflow submit ->
//   invalidate: ['inflows'], ['inflow-logs'], ['dashboard']

// Outflow submit (Expense) ->
//   invalidate: ['outflows'], ['expense-logs'], ['dashboard']

// Outflow submit (Payment) ->
//   invalidate: ['outflows'], ['payment-logs'], ['dashboard']
//   + agar payeeType === 'Investor' -> invalidate ['investors'] bhi
//   + agar payeeType === 'Lender' -> invalidate ['lenders'] bhi
//   + agar payeeType === 'Vendor' -> invalidate ['vendors'] bhi

// Vendor add/edit ->
//   invalidate: ['vendors']

// Investor/Lender repayment ->
//   invalidate: ['investors' or 'lenders'], ['payment-logs'], ['dashboard']