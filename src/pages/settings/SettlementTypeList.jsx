import ModuleListPage from '../ModuleListPage'
import { settlementTypeColumns, settlementTypeFormFields } from '../../modules/settlementType.config'

const mockData = [
    { name: 'Full Payment', status: 'active' },
    { name: 'Partial Payment', status: 'active' },
]

export default function SettlementTypeList() {
    return (
        <ModuleListPage
            title="Settlement Types"
            columns={settlementTypeColumns}
            formFields={settlementTypeFormFields}
            initialData={mockData}
        />
    )
}