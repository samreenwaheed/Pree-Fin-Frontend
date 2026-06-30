import api from './api'

export const getOrders = async () => {
  const res = await api.get('/orders')
  return res.data.data || []
}

export const createOrder = async (formData) => {
  const payload = {
    orderId: formData.orderName || `ORD-${Date.now()}`,
    orderName: formData.orderName || '',
    customerName: formData.customerName || '',
    customerId: formData.customerId || '000000000000000000000000',
    quantity: Number(formData.quantity || 1),
    date: formData.date || new Date(),
    revenue: Number(formData.revenue || 0),
    discount: Number(formData.discount || 0),
    expense: Number(formData.expense || 0),
    profit: Number(formData.profit || 0),
    status: formData.status || 'Pending',
  }
  const res = await api.post('/orders', payload)
  return res.data.data
}

export const updateOrder = async (id, data) => {
  const res = await api.put(`/orders/${id}`, data)
  return res.data.data
}

export const deleteOrder = async (id) => {
  const res = await api.delete(`/orders/${id}`)
  return res.data
}