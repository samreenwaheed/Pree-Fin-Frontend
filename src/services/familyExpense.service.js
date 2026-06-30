import api from './api'

export const getFamilyExpenses = async () => {
  const res = await api.get('/FamilyExpense')
  return res.data.data || []
}

export const createFamilyExpense = async (formData) => {
  const payload = {
    familyMemberName: formData.familyMemberName,
    totalExpense: Number(formData.totalExpense || 0),
    date: formData.date || new Date(),
    contact: formData.contact || '',
    notes: formData.notes || '',
  }
  const res = await api.post('/FamilyExpense', payload)
  return res.data.data
}

export const updateFamilyExpense = async (id, data) => {
  const res = await api.put(`/FamilyExpense/${id}`, data)
  return res.data.data
}

export const deleteFamilyExpense = async (id) => {
  const res = await api.delete(`/FamilyExpense/${id}`)
  return res.data
}