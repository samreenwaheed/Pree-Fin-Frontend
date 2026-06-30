import api from './api'

export const getPayments = async () => {
  const res = await api.get('/payments')
  return res.data.data || []
}

export const createPayment = async (formData) => {
  const payload = {
    date: formData.date,
    amount: Number(formData.amount || 0),
    paymentMethod: formData.paymentMethod || 'Cash',
    vendorName: formData.vendorName || '',
    orderName: formData.orderName || '',
    note: formData.notes || '',
  }
  const res = await api.post('/payments', payload)
  return res.data.data
}

export const updatePayment = async (id, data) => {
  const res = await api.put(`/payments/${id}`, data)
  return res.data.data
}

export const deletePayment = async (id) => {
  const res = await api.delete(`/payments/${id}`)
  return res.data
}