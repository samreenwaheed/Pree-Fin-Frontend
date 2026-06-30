import api from './api'

export const getStudents = async () => {
  const res = await api.get('/Student')
  return res.data.data || []
}

export const createStudent = async (formData) => {
  const payload = {
    studentId: formData.studentId || `STD-${Date.now()}`,
    studentName: formData.name || formData.studentName,
    fatherName: formData.fatherName || '',
    phone: formData.phone || '',
    email: formData.email || '',
    gender: formData.gender || 'Male',
    joinDate: formData.joinDate || new Date(),
    status: formData.status || 'Active',
  }
  const res = await api.post('/Student', payload)
  return res.data.data
}

export const updateStudent = async (id, data) => {
  const res = await api.put(`/Student/${id}`, data)
  return res.data.data
}

export const deleteStudent = async (id) => {
  const res = await api.delete(`/Student/${id}`)
  return res.data
}