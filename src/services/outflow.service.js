import api from './api'

export const getOutflows = async () => {
  const res = await api.get('/outflow')
  return res.data.data || []
}

export const createOutflow = async (formData) => {
  const payload = {
    date: formData.date,
    type: formData.type || 'Expense',
    category: formData.category,
    amount: Number(formData.amount || 0),
    settlement: formData.settlement || 'Credit',
    paymentMethod: formData.paymentMethod || 'Cash',
    vendorName: formData.vendorName || '',
    orderName: formData.orderName || '',
    employeeName: formData.employeeName || '',
    familyMemberName: formData.familyMemberName || '',
    businessExpenseType: formData.businessExpenseType || '',
    personalExpenseType: formData.personalExpenseType || '',
  }
  const res = await api.post('/outflow', payload)
  return res.data.data
}

export const updateOutflow = async (id, data) => {
  const res = await api.put(`/outflow/${id}`, data)
  return res.data.data
}

export const deleteOutflow = async (id) => {
  const res = await api.delete(`/outflow/${id}`)
  return res.data
}