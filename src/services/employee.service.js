import api from './api'

export const getEmployees = async () => {
  const res = await api.get('/employees')
  return res.data.data || []
}

export const createEmployee = async (formData) => {
  const payload = {
    employeeName: formData.employeeName,
    roleType: formData.rollType || formData.roleType || '',
    payroll: Number(formData.payroll || 0),
    contact: formData.phone || formData.contact || '',
    paymentMethod: formData.paymentMethod || 'Cash',
    status: formData.status || 'Active',
  }
  const res = await api.post('/employees', payload)
  return res.data.data
}

export const updateEmployee = async (id, data) => {
  const res = await api.put(`/employees/${id}`, data)
  return res.data.data
}

export const deleteEmployee = async (id) => {
  const res = await api.delete(`/employees/${id}`)
  return res.data
}