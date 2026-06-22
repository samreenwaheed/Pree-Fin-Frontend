import ModuleListPage from '../ModuleListPage'
import { employeeColumns, employeeFormFields } from '../../modules/employee.config'

const mockEmployees = [
    { name: 'Usman Tariq', designation: 'Accountant', salary: 60000, status: 'active' },
    { name: 'Sana Aslam', designation: 'Front Desk', salary: 35000, status: 'active' },
]

export default function EmployeeList() {
    return (
        <ModuleListPage
            title="Employees"
            columns={employeeColumns}
            formFields={employeeFormFields}
            initialData={mockEmployees}
        />
    )
}