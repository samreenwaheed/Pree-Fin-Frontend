export const courseColumns = [
  { accessorKey: 'courseId', header: 'Course ID' },
  { accessorKey: 'name', header: 'Course Name' },
  { accessorKey: 'category', header: 'Category' },
  { accessorKey: 'duration', header: 'Duration' },
  { accessorKey: 'instructorId', header: 'Instructor ID' },
  { accessorKey: 'status', header: 'Status' },
]

export const courseFormFields = [
  { name: 'courseId', label: 'Course ID', type: 'text', required: true },
  { name: 'name', label: 'Course Name', type: 'text', required: true },
  { name: 'category', label: 'Category', type: 'select', required: true,
    options: [
      { label: 'Web Development', value: 'Web Development' },
      { label: 'AI', value: 'AI' },
      { label: 'Graphic Design', value: 'Graphic Design' },
      { label: 'Video Editing', value: 'Video Editing' },
      { label: 'SEO & Marketing', value: 'SEO & Marketing' },
    ]},
  { name: 'duration', label: 'Duration', type: 'text' },
  { name: 'instructorId', label: 'Instructor ID', type: 'text' },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ]},
  { name: 'notes', label: 'Notes', type: 'text' },
]

export const courseCategoryFilterOptions = [
  { label: 'All Category', value: '' },
  { label: 'Web Development', value: 'Web Development' },
  { label: 'AI', value: 'AI' },
  { label: 'Graphic Design', value: 'Graphic Design' },
  { label: 'Video Editing', value: 'Video Editing' },
  { label: 'SEO & Marketing', value: 'SEO & Marketing' },
]

export const courseStatusFilterOptions = [
  { label: 'All Status', value: '' },
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
]

export const getCourseKpis = (data) => {
  return [
    { label: 'Total Courses', value: 45 },
    { label: 'Active Courses', value: 32 },
    { label: 'Total Enrollments', value: 1250 },
  ]
}

export const courseInstructorBreakdown = [
  { name: 'Investor', value: 10 },
  { name: 'Orders', value: 25 },
  { name: 'Courses', value: 40 },
  { name: 'Lender', value: 15 },
  { name: 'Owner', value: 20 },
]

export const coursePayrollPerMonth = [
  { month: 'Jan', cost: 38000 }, { month: 'Feb', cost: 40000 },
  { month: 'Mar', cost: 42000 }, { month: 'Apr', cost: 44000 },
  { month: 'May', cost: 47000 },
]