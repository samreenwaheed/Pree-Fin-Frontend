export const formatPKR = (amount) =>
  new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0,
  }).format(amount)