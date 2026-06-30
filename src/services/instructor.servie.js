import api from './api'

export const getInstructors = async () => {
  const res = await api.get('/Instructor')
  return res.data.data || []
}

export const createInstructor = async (formData) => {
  const payload = {
    instructorId: formData.instructorId || `INS-${Date.now()}`,
    instructorName: formData.name || formData.instructorName,
    speciality: formData.specialization || formData.speciality || '',
    phone: formData.phone || '',
    email: formData.email || '',
    salaryType: formData.salaryType || 'Monthly',
    status: formData.status || 'Active',
  }
  const res = await api.post('/Instructor', payload)
  return res.data.data
}

export const updateInstructor = async (id, data) => {
  const res = await api.put(`/Instructor/${id}`, data)
  return res.data.data
}

export const deleteInstructor = async (id) => {
  const res = await api.delete(`/Instructor/${id}`)
  return res.data
}