import api from './api'

export const getBusinessExpenses = async () => {
  const res = await api.get('/businessExpense')
  return res.data.data || []
}

export const createBusinessExpense = async (formData) => {
  const payload = {
    expenseType: formData.businessExpenseType || formData.expenseType,
    description: formData.description || '',
    totalExpense: Number(formData.totalExpense || 0),
  }
  const res = await api.post('/businessExpense', payload)
  return res.data.data
}

export const updateBusinessExpense = async (id, data) => {
  const res = await api.put(`/businessExpense/${id}`, data)
  return res.data.data
}

export const deleteBusinessExpense = async (id) => {
  const res = await api.delete(`/businessExpense/${id}`)
  return res.data
}