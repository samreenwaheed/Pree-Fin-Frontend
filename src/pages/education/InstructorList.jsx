import ModuleListPage from '../ModuleListPage'
import { instructorColumns, instructorFormFields } from '../../modules/instructor.config'

const mockInstructors = [
    { name: 'Hassan Raza', contact: '0333-7778899', specialization: 'Web Development', status: 'active' },
    { name: 'Ayesha Malik', contact: '0345-1122334', specialization: 'Graphic Design', status: 'active' },
]

export default function InstructorList() {
    return (
        <ModuleListPage
            title="Instructors"
            columns={instructorColumns}
            formFields={instructorFormFields}
            initialData={mockInstructors}
        />
    )
}
