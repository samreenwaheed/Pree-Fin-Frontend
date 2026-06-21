export const enrollmentColumns = [
  { accessorKey: 'studentName', header: 'Student' },
  { accessorKey: 'courseName', header: 'Course' },
  { accessorKey: 'instructorName', header: 'Instructor' },
  { accessorKey: 'enrollDate', header: 'Enroll Date' },
  { accessorKey: 'feeStatus', header: 'Fee Status' },
]

export const getEnrollmentFormFields = (students, courses, instructors) => [
  { name: 'studentName', label: 'Student', type: 'select', required: true,
    options: students.map(s => ({ label: s.name, value: s.name })) },

  { name: 'courseName', label: 'Course', type: 'select', required: true,
    options: courses.map(c => ({ label: c.name, value: c.name })) },

  { name: 'instructorName', label: 'Instructor', type: 'select', required: true,
    options: instructors.map(i => ({ label: i.name, value: i.name })) },

  { name: 'enrollDate', label: 'Enroll Date', type: 'date', required: true },
  { name: 'feeStatus', label: 'Fee Status', type: 'select',
    options: [
      { label: 'Paid', value: 'paid' },
      { label: 'Pending', value: 'pending' },
    ]},
]