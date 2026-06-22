import ModuleListPage from '../ModuleListPage'
import { shipmentColumns, shipmentFormFields } from '../../modules/shipment.config'

const mockShipments = [
    { orderNumber: 'ORD-1001', destination: 'Lahore', courier: 'TCS', status: 'delivered' },
]

export default function ShipmentList() {
    return (
        <ModuleListPage
            title="Shipments"
            columns={shipmentColumns}
            formFields={shipmentFormFields}
            initialData={mockShipments}
        />
    )
}