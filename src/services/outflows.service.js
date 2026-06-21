import api from './api'

export const getOutflows = () =>
  api.get('/outflows').then(res => res.data)

export const createOutflow = (data) =>
  api.post('/outflows', data).then(res => res.data)

export const updateOutflow = (id, data) =>
  api.put(`/outflows/${id}`, data).then(res => res.data)

export const deleteOutflow = (id) =>
  api.delete(`/outflows/${id}`)