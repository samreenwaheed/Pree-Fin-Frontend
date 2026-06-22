import ModuleListPage from '../ModuleListPage'
import { expenseTypeColumns, expenseTypeFormFields } from '../../modules/expenseType.config'

const mockData = [
    { name: 'Salaries', status: 'active' },
    { name: 'Rent', status: 'active' },
    { name: 'Marketing', status: 'active' },
]

export default function ExpenseTypeList() {
    return (
        <ModuleListPage
            title="Business Expense Types"
            columns={expenseTypeColumns}
            formFields={expenseTypeFormFields}
            initialData={mockData}
        />
    )
}