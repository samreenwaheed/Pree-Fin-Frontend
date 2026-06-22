import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import { orderColumns, getOrderFormFields } from '../../modules/order.config'

const mockCustomers = [
    { name: 'Zain Traders' }, { name: 'Bilal Hardware' },
]

const mockOrders = [
    { orderNumber: 'ORD-1001', customerName: 'Zain Traders', amount: 75000, orderDate: '2026-06-05', status: 'completed' },
]

export default function OrderList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockOrders)

    const formFields = getOrderFormFields(mockCustomers)

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Order added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Orders</h1>
                <Button onClick={() => setIsOpen(true)}>+ Add Order</Button>
            </div>

            <DataTable columns={orderColumns} data={data} />

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Order"
                fields={formFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}