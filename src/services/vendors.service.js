import api from './api'

export const getVendors = async () => {
  const res = await api.get('/vendors')
  return res.data.data || []
}

export const createVendor = async (formData) => {
  const payload = {
    vendorName: formData.vendorName,
    serviceType: formData.serviceType || '',
    openingPayableBalance: Number(formData.openingPayableBalance || 0),
    totalPayable: Number(formData.totalPayable || 0),
    totalPaid: Number(formData.totalPaid || 0),
    remainingBalance: Number(formData.remainingBalance || 0),
    address: formData.address || '',
    contact: formData.contact || '',
    orderName: formData.orderName || '',
  }
  const res = await api.post('/vendors', payload)
  return res.data.data
}

export const updateVendor = async (id, data) => {
  const res = await api.put(`/vendors/${id}`, data)
  return res.data.data
}

export const deleteVendor = async (id) => {
  const res = await api.delete(`/vendors/${id}`)
  return res.data
}