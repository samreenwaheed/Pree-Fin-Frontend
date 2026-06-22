import ModuleListPage from '../ModuleListPage'
import { paymentMethodColumns, paymentMethodFormFields } from '../../modules/paymentMethod.config'

const mockData = [
    { name: 'Cash', status: 'active' },
    { name: 'Bank Transfer', status: 'active' },
    { name: 'Card', status: 'active' },
]

export default function PaymentMethodList() {
    return (
        <ModuleListPage
            title="Payment Methods"
            columns={paymentMethodColumns}
            formFields={paymentMethodFormFields}
            initialData={mockData}
        />
    )
}