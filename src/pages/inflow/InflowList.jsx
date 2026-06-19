import ModuleListPage from '../ModuleListPage'
import { inflowFormFields } from '../../modules/inflow.config'

const inflowColumns = [
    { accessorKey: 'date', header: 'Date' },
    { accessorKey: 'inflowType', header: 'Type' },
    { accessorKey: 'amount', header: 'Amount (PKR)' },
    { accessorKey: 'paymentMethod', header: 'Payment Method' },
]

const mockInflows = [
    { date: '2026-06-01', inflowType: 'Course Fee', amount: 50000, paymentMethod: 'Cash' },
    { date: '2026-06-03', inflowType: 'Investor', amount: 200000, paymentMethod: 'Bank Transfer' },
]

export default function InflowList() {
    return (
        <ModuleListPage
            title="Inflow"
            columns={inflowColumns}
            formFields={inflowFormFields}
            initialData={mockInflows}
        />
    )
}