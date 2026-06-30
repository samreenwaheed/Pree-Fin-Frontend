import api from './api'

export const getEnrollments = async () => {
  const res = await api.get('/Enrollment')
  return res.data.data || []
}

export const createEnrollment = async (formData) => {
  const payload = {
    enrollmentId: formData.enrollmentId || `ENR-${Date.now()}`,
    studentId: formData.studentId || '',
    courseId: formData.courseId || '',
    instructorId: formData.instructorId || '',
    agreedFee: Number(formData.agreedFee || 0),
    discount: Number(formData.discount || 0),
    finalFee: Number(formData.finalFee || 0),
    paidFee: Number(formData.paidFee || 0),
    remainingFee: Number(formData.remainingFee || 0),
    lastPaymentDate: formData.lastPaymentDate || null,
    lastPaymentMethod: formData.lastPaymentTable || 'Cash',
    enrollmentDate: formData.enrollmentDate || new Date(),
    status: formData.status || 'Active',
  }
  const res = await api.post('/Enrollment', payload)
  return res.data.data
}

export const updateEnrollment = async (id, data) => {
  const res = await api.put(`/Enrollment/${id}`, data)
  return res.data.data
}

export const deleteEnrollment = async (id) => {
  const res = await api.delete(`/Enrollment/${id}`)
  return res.data
}