import api from './api'

export const getOwnerIncomes = async () => {
  const res = await api.get('/OwnerIncome')
  return res.data.data || []
}

export const createOwnerIncome = async (formData) => {
  const payload = {
    incomeId: `INC-${Date.now()}`,
    date: formData.date,
    incomeType: formData.incomeType,
    sourceName: formData.sourceName,
    amount: Number(formData.amount || 0),
    addedToBusiness: formData.addedToBusiness === 'Yes',
    businessAmount: Number(formData.businessAmount || 0),
    ownerKeptAmount: Number(formData.ownerKeptAmount || 0),
    notes: formData.notes || '',
  }
  const res = await api.post('/OwnerIncome', payload)
  return res.data.data
}

export const updateOwnerIncome = async (id, data) => {
  const res = await api.put(`/OwnerIncome/${id}`, data)
  return res.data.data
}

export const deleteOwnerIncome = async (id) => {
  const res = await api.delete(`/OwnerIncome/${id}`)
  return res.data
}