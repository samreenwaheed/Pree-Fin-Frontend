import api from './api'

export const getPersonalExpenses = async () => {
  const res = await api.get('/PersonalExpense')
  return res.data.data || []
}

export const createPersonalExpense = async (formData) => {
  const payload = {
    expenseType: formData.personalExpenseType || formData.expenseType,
    description: formData.description || '',
    totalExpense: Number(formData.totalExpense || 0),
    date: formData.date || new Date(),
  }
  const res = await api.post('/PersonalExpense', payload)
  return res.data.data
}

export const updatePersonalExpense = async (id, data) => {
  const res = await api.put(`/PersonalExpense/${id}`, data)
  return res.data.data
}

export const deletePersonalExpense = async (id) => {
  const res = await api.delete(`/PersonalExpense/${id}`)
  return res.data
}