import api from './api'

export const getVendors = () =>
  api.get('/vendors').then(res => res.data)

export const createVendor = (data) =>
  api.post('/vendors', data).then(res => res.data)

export const updateVendor = (id, data) =>
  api.put(`/vendors/${id}`, data).then(res => res.data)

export const deleteVendor = (id) =>
  api.delete(`/vendors/${id}`)