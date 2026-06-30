import api from './api'

export const getInvestors = async () => {
  const res = await api.get('/Investor')
  return res.data.data || []
}

export const createInvestor = async (formData) => {
  const payload = {
    investorId: formData.investorId || `INV-${Date.now()}`,
    date: formData.date,
    investorName: formData.investorName || formData.name || '',
    investedAmount: Number(formData.investedAmount || 0),
    investorPercent: Number(formData.percentage || 0),
    totalReturnDue: Number(formData.returnDue || 0),
    totalPaidBack: 0,
    remainingPayable: Number(formData.investedAmount || 0),
    status: formData.status || 'Active',
    notes: formData.notes || '',
  }
  const res = await api.post('/Investor', payload)
  return res.data.data
}

export const updateInvestor = async (id, data) => {
  const res = await api.put(`/Investor/${id}`, data)
  return res.data.data
}

export const deleteInvestor = async (id) => {
  const res = await api.delete(`/Investor/${id}`)
  return res.data
}