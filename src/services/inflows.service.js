import api from './api'

export const getInflows = async () => {
  const res = await api.get('/Inflow')
  return res.data.data || []
}

export const createInflow = async (formData) => {
  const payload = {
    inflowId: `INF-${Date.now()}`,
    date: formData.date,
    inflowType: formData.inflowType,
    sourceType: formData.inflowType,
    amount: Number(formData.amount || 0),
    businessAmount: Number(formData.businessAmount || 0),
    ownerKeptAmount: Number(formData.ownerKeptAmount || 0),
    notes: formData.notes || '',
    addedToBusiness: false,
  }
  const res = await api.post('/Inflow', payload)
  return res.data.data
}

export const updateInflow = async (id, data) => {
  const res = await api.put(`/Inflow/${id}`, data)
  return res.data.data
}

export const deleteInflow = async (id) => {
  const res = await api.delete(`/Inflow/${id}`)
  return res.data
}