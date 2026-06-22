import ModuleListPage from '../ModuleListPage'
import { customerColumns, customerFormFields } from '../../modules/customer.config'

const mockCustomers = [
    { name: 'Zain Traders', contact: '0300-1234567', totalOrders: 5, status: 'active' },
    { name: 'Bilal Hardware', contact: '0321-9876543', totalOrders: 2, status: 'active' },
]

export default function CustomerList() {
    return (
        <ModuleListPage
            title="Customers"
            columns={customerColumns}
            formFields={customerFormFields}
            initialData={mockCustomers}
        />
    )
}