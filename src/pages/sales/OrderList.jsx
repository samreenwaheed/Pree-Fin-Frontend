import ModuleListPage from '../ModuleListPage'
import { orderColumns, orderFormFields } from '../../modules/order.config'

const mockOrders = [
    { orderNumber: 'ORD-1001', customerName: 'Zain Traders', amount: 75000, orderDate: '2026-06-05', status: 'completed' },
    { orderNumber: 'ORD-1002', customerName: 'Bilal Hardware', amount: 32000, orderDate: '2026-06-09', status: 'pending' },
]

export default function OrderList() {
    return (
        <ModuleListPage
            title="Orders"
            columns={orderColumns}
            formFields={orderFormFields}
            initialData={mockOrders}
        />
    )
}