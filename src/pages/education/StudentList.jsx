import ModuleListPage from '../ModuleListPage'
import { studentColumns, studentFormFields } from '../../modules/student.config'

const mockStudents = [
    { name: 'Ali Khan', contact: '0300-1112233', course: 'Web Development', feeStatus: 'paid' },
    { name: 'Fatima Noor', contact: '0321-4445566', course: 'Graphic Design', feeStatus: 'pending' },
]

export default function StudentList() {
    return (
        <ModuleListPage
            title="Students"
            columns={studentColumns}
            formFields={studentFormFields}
            initialData={mockStudents}
        />
    )
}