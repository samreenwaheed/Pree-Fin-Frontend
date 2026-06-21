import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import { enrollmentColumns, getEnrollmentFormFields } from '../../modules/enrollment.config'

const mockStudents = [
    { name: 'Ali Khan' }, { name: 'Fatima Noor' },
]
const mockCourses = [
    { name: 'Web Development' }, { name: 'Graphic Design' },
]
const mockInstructors = [
    { name: 'Hassan Raza' }, { name: 'Ayesha Malik' },
]

const mockEnrollments = [
    { studentName: 'Ali Khan', courseName: 'Web Development', instructorName: 'Hassan Raza', enrollDate: '2026-06-01', feeStatus: 'paid' },
]

export default function EnrollmentList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockEnrollments)

    const formFields = getEnrollmentFormFields(mockStudents, mockCourses, mockInstructors)

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Enrollment added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Enrollments</h1>
                <Button onClick={() => setIsOpen(true)}>+ Add Enrollment</Button>
            </div>

            <DataTable columns={enrollmentColumns} data={data} />

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Enrollment"
                fields={formFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}