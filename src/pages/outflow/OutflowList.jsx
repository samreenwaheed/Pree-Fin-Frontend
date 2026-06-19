import ModuleListPage from '../ModuleListPage'
import { outflowFormFields } from '../../modules/outflow.config'

const outflowColumns = [
    { accessorKey: 'date', header: 'Date' },
    { accessorKey: 'outflowType', header: 'Type' },
    { accessorKey: 'amount', header: 'Amount (PKR)' },
    { accessorKey: 'paymentMethod', header: 'Payment Method' },
]

const mockOutflows = [
    { date: '2026-06-02', outflowType: 'Expense', amount: 30000, paymentMethod: 'Cash' },
]

export default function OutflowList() {
    return (
        <ModuleListPage
            title="Outflow"
            columns={outflowColumns}
            formFields={outflowFormFields}
            initialData={mockOutflows}
        />
    )
}