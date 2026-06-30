import api from './api'

export const getCourses = async () => {
  const res = await api.get('/course')
  return res.data.data || []
}

export const createCourse = async (formData) => {
  const payload = {
    courseId: formData.courseId || `CRS-${Date.now()}`,
    courseName: formData.name || formData.courseName,
    category: formData.category || '',
    duration: formData.duration || '',
    instructorId: formData.instructorId || '',
    status: formData.status || 'Active',
    notes: formData.notes || '',
  }
  const res = await api.post('/course', payload)
  return res.data.data
}

export const updateCourse = async (id, data) => {
  const res = await api.put(`/course/${id}`, data)
  return res.data.data
}

export const deleteCourse = async (id) => {
  const res = await api.delete(`/course/${id}`)
  return res.data
}