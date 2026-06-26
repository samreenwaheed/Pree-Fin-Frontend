export const enrollmentColumns = [
  { accessorKey: 'enrollmentId', header: 'Enrollment ID' },
  { accessorKey: 'studentId', header: 'Student ID' },
  { accessorKey: 'courseId', header: 'Course ID' },
  { accessorKey: 'instructorId', header: 'Instructor ID' },
  { accessorKey: 'agreedFee', header: 'Agreed Fee' },
  { accessorKey: 'paidFee', header: 'Paid Fee' },
  { accessorKey: 'remainingFee', header: 'Remaining Fee' },
  { accessorKey: 'enrollmentDate', header: 'Enrollment Date' },
  { accessorKey: 'status', header: 'Status' },
]

export const getEnrollmentFormFields = (students, courses, instructors) => [
  { name: 'enrollmentId', label: 'Enrollment ID', type: 'text', required: true },

  { name: 'studentId', label: 'Student ID', type: 'select', required: true,
    options: students.map(s => ({ label: s.studentId, value: s.studentId })) },

  { name: 'courseId', label: 'Course ID', type: 'select', required: true,
    options: courses.map(c => ({ label: c.courseId, value: c.courseId })) },

  { name: 'instructorId', label: 'Instructor ID', type: 'select', required: true,
    options: instructors.map(i => ({ label: i.instructorId, value: i.instructorId })) },

  { name: 'agreedFee', label: 'Agreed Fee', type: 'number', required: true },
  { name: 'discount', label: 'Discount', type: 'number' },
  { name: 'finalFee', label: 'Final Fee', type: 'number' },
  { name: 'paidFee', label: 'Paid Fee', type: 'number' },
  { name: 'remainingFee', label: 'Remaining Fee', type: 'number' },
  { name: 'lastPaymentDate', label: 'Last Payment Date', type: 'date' },
  { name: 'lastPaymentTable', label: 'Last Payment Table', type: 'text' },
  { name: 'enrollmentDate', label: 'Enrollment Date', type: 'date', required: true },
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Completed', value: 'completed' },
      { label: 'Dropped', value: 'dropped' },
    ]},
]

export const enrollmentStatusFilterOptions = [
  { label: 'All Status', value: '' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
  { label: 'Dropped', value: 'dropped' },
]

export const getEnrollmentKpis = (data) => {
  return [
    { label: 'Total Enrollment', value: 1500 },
    { label: 'Active Enrollments', value: 1200 },
    { label: 'Completed Enrollments', value: 500 },
  ]
}

export const revenueFromEnrollment = [
  { month: 'Jan', revenue: 20 },
  { month: 'Feb', revenue: 42 },
  { month: 'Mar', revenue: 68 },
  { month: 'Apr', revenue: 85 },
  { month: 'May', revenue: 100 },
]

export const enrollmentByCourseName = [
  { name: 'AI Agentic AI', value: 100 },
  { name: 'Web Development', value: 78 },
  { name: 'Graphic Design', value: 55 },
  { name: 'SEO & Marketing', value: 40 },
]

export const enrollmentStatusData = [
  { name: 'Active', value: 79 },
  { name: 'Completed', value: 18 },
  { name: 'Dropped', value: 6 },
]