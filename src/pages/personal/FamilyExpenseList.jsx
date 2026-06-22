import ModuleListPage from '../ModuleListPage'
import { familyExpenseColumns, familyExpenseFormFields } from '../../modules/familyExpense.config'

const mockData = [
    { category: 'Groceries', amount: 25000, date: '2026-06-03' },
]

export default function FamilyExpenseList() {
    return (
        <ModuleListPage
            title="Family Expense"
            columns={familyExpenseColumns}
            formFields={familyExpenseFormFields}
            initialData={mockData}
        />
    )
}