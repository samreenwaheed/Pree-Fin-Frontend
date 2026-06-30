import api from './api'

export const getExpenses = async () => {
  const res = await api.get('/expenses')
  return res.data.data || []
}

export const createExpense = async (formData) => {
  const payload = {
    date: formData.date,
    category: formData.category,
    amount: Number(formData.amount || 0),
    settlement: formData.settlement || 'Credit',
    paymentMethod: formData.paymentMethod || 'Cash',
    vendorName: formData.vendorName || '',
    orderName: formData.orderName || '',
    employeeName: formData.employeeName || '',
    familyMemberName: formData.familyMemberName || '',
    businessExpenseType: formData.businessExpenseType || '',
    personalExpenseType: formData.personalExpenseType || '',
  }
  const res = await api.post('/expenses', payload)
  return res.data.data
}

export const updateExpense = async (id, data) => {
  const res = await api.put(`/expenses/${id}`, data)
  return res.data.data
}

export const deleteExpense = async (id) => {
  const res = await api.delete(`/expenses/${id}`)
  return res.data
}