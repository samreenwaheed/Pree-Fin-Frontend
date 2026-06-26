export const instructorColumns = [
  { accessorKey: 'instructorId', header: 'Instructor ID' },
  { accessorKey: 'name', header: 'Instructor Name' },
  { accessorKey: 'specialization', header: 'Speciality' },
  { accessorKey: 'salaryType', header: 'Salary Type' },
  { accessorKey: 'phone', header: 'Phone' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'status', header: 'Status' },
]

export const instructorFormFields = [
  { name: 'instructorId', label: 'Instructor ID', type: 'text', required: true },
  { name: 'name', label: 'Instructor Name', type: 'text', required: true },
  { name: 'specialization', label: 'Speciality', type: 'select', required: true,
    options: [
      { label: 'Full Stack Development', value: 'Full Stack Development' },
      { label: 'Graphic Design', value: 'Graphic Design' },
      { label: 'AI Specialist', value: 'AI Specialist' },
      { label: 'SEO & Marketing', value: 'SEO & Marketing' },
      { label: 'Video Editing', value: 'Video Editing' },
    ]},
  { name: 'salaryType', label: 'Salary Type', type: 'select',
    options: [
      { label: 'Fixed', value: 'Fixed' },
      { label: 'Per Course', value: 'Per Course' },
      { label: 'Hourly', value: 'Hourly' },
    ]},
  { name: 'phone', label: 'Phone', type: 'text' },
  { name: 'email', label: 'Email', type: 'text' },
  { name: 'status', label: 'Status', type: 'select',
    options: [{ label: 'Active', value: 'active' }, { label: 'Inactive', value: 'inactive' }] },
]

export const getInstructorKpis = (data) => {
  return [
    { label: 'Total Instructor', value: data.length },
    { label: 'Total Courses', value: 5 },
    { label: 'Student Actives', value: 500 },
  ]
}

export const instructorByCourseData = [
  { name: 'Full Stack Development', value: 40 },
  { name: 'Graphic Design', value: 10 },
  { name: 'AI Specialist', value: 30 },
  { name: 'SEO & Marketing', value: 15 },
  { name: 'Video Editing', value: 5 },
]

export const payrollCostPerMonth = [
  { month: 'Jan', cost: 4000 }, { month: 'Feb', cost: 4200 },
  { month: 'Mar', cost: 4500 }, { month: 'Apr', cost: 4600 },
  { month: 'May', cost: 4800 },
]