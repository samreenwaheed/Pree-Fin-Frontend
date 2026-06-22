import ModuleListPage from '../ModuleListPage'
import { personalExpenseColumns, personalExpenseFormFields } from '../../modules/personalExpense.config'

const mockData = [
    { category: 'Entertainment', amount: 8000, date: '2026-06-05' },
]

export default function PersonalExpenseList() {
    return (
        <ModuleListPage
            title="Personal Expense"
            columns={personalExpenseColumns}
            formFields={personalExpenseFormFields}
            initialData={mockData}
        />
    )
}