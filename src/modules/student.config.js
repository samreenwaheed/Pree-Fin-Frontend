export const studentColumns = [
  { accessorKey: 'studentId', header: 'Student ID' },
  { accessorKey: 'name', header: 'Student Name' },
  { accessorKey: 'fatherName', header: 'Father Name' },
  { accessorKey: 'joinDate', header: 'Join Date' },
  { accessorKey: 'phone', header: 'Phone' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'gender', header: 'Gender' },
  { accessorKey: 'status', header: 'Status' },
]

export const studentFormFields = [
  { name: 'studentId', label: 'Student ID', type: 'text', required: true },
  { name: 'name', label: 'Student Name', type: 'text', required: true },
  { name: 'fatherName', label: 'Father Name', type: 'text' },
  { name: 'joinDate', label: 'Join Date', type: 'date', required: true },
  { name: 'phone', label: 'Phone', type: 'text' },
  { name: 'email', label: 'Email', type: 'text' },
  { name: 'gender', label: 'Gender', type: 'select',
    options: [
      { label: 'Male', value: 'Male' },
      { label: 'Female', value: 'Female' },
      { label: 'Other', value: 'Other' },
    ]},
  { name: 'status', label: 'Status', type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Graduated', value: 'graduated' },
      { label: 'Dropped', value: 'dropped' },
    ]},
]

export const studentStatusFilterOptions = [
  { label: 'All Status', value: '' },
  { label: 'Active', value: 'active' },
  { label: 'Graduated', value: 'graduated' },
  { label: 'Dropped', value: 'dropped' },
]

export const getStudentKpis = (data) => {
  return [
    { label: 'Total Students', value: 500 },
    { label: 'Active Students', value: 350 },
    { label: 'Total Enrollments', value: 200 },
  ]
}

export const studentEnrollmentTrend = [
  { month: 'Jan', activeStudents: 40, newEnrollments: 10 },
  { month: 'Feb', activeStudents: 55, newEnrollments: 22 },
  { month: 'Mar', activeStudents: 70, newEnrollments: 38 },
  { month: 'Apr', activeStudents: 85, newEnrollments: 55 },
  { month: 'May', activeStudents: 95, newEnrollments: 70 },
]

export const studentByCoursesData = [
  { name: 'Web Development', value: 30 },
  { name: 'AI', value: 20 },
  { name: 'Video Editing', value: 15 },
  { name: 'Graphic Design', value: 20 },
  { name: 'SEO & Marketing', value: 15 },
]

export const studentStatusData = [
  { name: 'Active', value: 79 },
  { name: 'Graduated', value: 18 },
  { name: 'Dropped', value: 6 },
]