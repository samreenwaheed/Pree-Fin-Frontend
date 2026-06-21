import api from './api'

export const getInflows = () =>
  api.get('/inflows').then(res => res.data)

export const createInflow = (data) =>
  api.post('/inflows', data).then(res => res.data)

export const updateInflow = (id, data) =>
  api.put(`/inflows/${id}`, data).then(res => res.data)

export const deleteInflow = (id) =>
  api.delete(`/inflows/${id}`)