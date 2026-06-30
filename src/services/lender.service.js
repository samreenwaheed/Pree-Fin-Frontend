import api from './api'

export const getLenders = async () => {
  const res = await api.get('/Lender')
  return res.data.data || []
}

export const createLender = async (formData) => {
  const payload = {
    lenderId: formData.lenderId || `LEN-${Date.now()}`,
    date: formData.date || new Date(),
    lenderName: formData.lenderName || '',
    loanAmount: Number(formData.loanAmount || 0),
    addedToBusiness: formData.addedToBusiness === 'Yes',
    businessAmount: Number(formData.businessAmount || 0),
    ownerKeptAmount: Number(formData.ownerKeptAmount || 0),
    totalReturned: 0,
    remainingAmount: Number(formData.remainingAmount || formData.loanAmount || 0),
    dueDate: formData.dueDate || null,
    responsibility: formData.responsibility || 'Business',
    status: formData.status || 'Active',
  }
  const res = await api.post('/Lender', payload)
  return res.data.data
}

export const updateLender = async (id, data) => {
  const res = await api.put(`/Lender/${id}`, data)
  return res.data.data
}

export const deleteLender = async (id) => {
  const res = await api.delete(`/Lender/${id}`)
  return res.data
}