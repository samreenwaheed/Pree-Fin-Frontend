import ModuleListPage from '../ModuleListPage'
import { vendorColumns, vendorFormFields } from '../../modules/vendor.config'

const mockVendors = [
    { name: 'Zain Traders', contact: '0300-1234567', totalDue: 45000, status: 'active' },
    { name: 'Bilal Hardware', contact: '0321-9876543', totalDue: 12000, status: 'inactive' },
]

export default function VendorList() {
    return (
        <ModuleListPage
            title="Vendor"
            columns={vendorColumns}
            formFields={vendorFormFields}
            initialData={mockVendors}
        />
    )
}