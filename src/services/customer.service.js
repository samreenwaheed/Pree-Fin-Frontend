import api from './api'

export const getCustomers = async () => {
  const res = await api.get('/customers')
  return res.data.data || []
}

export const createCustomer = async (formData) => {
  const payload = {
    customerName: formData.customerName,
    companyName: formData.companyName || 'N/A',
    phoneNo: formData.phoneNo || `03${Date.now()}`.slice(0, 11),
    totalOrders: Number(formData.totalOrders || 0),
    totalRevenue: Number(formData.totalRevenue || 0),
    totalExpense: Number(formData.totalExpense || 0),
    totalProfit: Number(formData.totalProfit || 0),
    address: formData.address || '',
    status: formData.status || 'Active',
  }
  const res = await api.post('/customers', payload)
  return res.data.data
}

export const updateCustomer = async (id, data) => {
  const res = await api.put(`/customers/${id}`, data)
  return res.data.data
}

export const deleteCustomer = async (id) => {
  const res = await api.delete(`/customers/${id}`)
  return res.data
}