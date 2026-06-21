import ModuleListPage from '../ModuleListPage'
import { courseColumns, courseFormFields } from '../../modules/course.config'

const mockCourses = [
    { name: 'Web Development', duration: '3 months', fee: 25000, status: 'active' },
    { name: 'Graphic Design', duration: '2 months', fee: 18000, status: 'active' },
]

export default function CourseList() {
    return (
        <ModuleListPage
            title="Courses"
            columns={courseColumns}
            formFields={courseFormFields}
            initialData={mockCourses}
        />
    )
}