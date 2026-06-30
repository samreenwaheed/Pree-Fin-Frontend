import api from './api'

export const getShipments = async () => {
  const res = await api.get('/shipment')
  return res.data.data || []
}

export const createShipment = async (formData) => {
  const payload = {
    orderId: formData.orderName || `ORD-${Date.now()}`,
    vendorName: formData.vendorName || 'Unknown',
    shipmentDate: formData.shipmentDate || new Date(),
    amount: Number(formData.amount || 0),
    status: formData.status || 'Pending',
  }
  const res = await api.post('/shipment', payload)
  return res.data.data
}

export const updateShipment = async (id, data) => {
  const res = await api.put(`/shipment/${id}`, data)
  return res.data.data
}

export const deleteShipment = async (id) => {
  const res = await api.delete(`/shipment/${id}`)
  return res.data
}