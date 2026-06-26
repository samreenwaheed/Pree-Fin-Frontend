import { useState } from 'react'
import { Search } from 'lucide-react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import PaymentMethodDonutChart from '../../components/charts/PaymentMethodDonutChart'
import {
    paymentMethodColumns, paymentMethodFormFields,
    getPaymentMethodKpis, getPaymentMethodShare,
} from '../../modules/paymentMethod.config'

const mockPaymentMethods = [
    { id: 1, paymentMethod: 'Easypaisa', totalExpense: 200000, description: 'Mobile wallet payments' },
    { id: 2, paymentMethod: 'JazzCash', totalExpense: 300000, description: 'Mobile wallet payments' },
    { id: 3, paymentMethod: 'Cheque', totalExpense: 400000, description: 'Vendor cheque payments' },
    { id: 4, paymentMethod: 'Bank', totalExpense: 600000, description: 'Bank transfer payments' },
    { id: 5, paymentMethod: 'Cash', totalExpense: 500000, description: 'Cash on hand payments' },
]

export default function PaymentMethodList() {
    const [data, setData] = useState(mockPaymentMethods)
    const [search, setSearch] = useState('')
    const [view, setView] = useState('dashboard')
    const [isOpen, setIsOpen] = useState(false)
    const [editingItem, setEditingItem] = useState(null)

    const filteredData = data.filter((d) =>
        d.paymentMethod.toLowerCase().includes(search.toLowerCase())
    )

    const kpis = getPaymentMethodKpis(data)
    const shareData = getPaymentMethodShare(data)

    const handleAddClick = () => {
        setEditingItem(null)
        setIsOpen(true)
    }

    const handleEdit = (item) => {
        setEditingItem(item)
        setIsOpen(true)
    }

    const handleDelete = (item) => {
        setData((prev) => prev.filter((d) => d.id !== item.id))
        toast.success('Payment method deleted')
    }

    const handleSubmit = (formData) => {
        if (editingItem) {
            setData((prev) =>
                prev.map((d) => (d.id === editingItem.id ? { ...d, ...formData } : d))
            )
            toast.success('Payment method updated')
        } else {
            setData((prev) => [...prev, { id: Date.now(), ...formData }])
            toast.success('Payment method added')
        }
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Payment Method</h1>
                <Button
                    variant="secondary"
                    onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}
                >
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    {/* Search + Add */}
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <div className="relative flex-1 max-w-sm">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-textmain/40" />
                            <input
                                type="text"
                                placeholder="Search by Payment Method"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 border border-border rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                        </div>
                        <Button onClick={handleAddClick}>+ Add Payment Method</Button>
                    </div>

                    {/* KPI cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <KPICard key={kpi.label} label={kpi.label.toUpperCase()} value={kpi.value} currency="PKR" />
                        ))}
                    </div>

                    {/* Donut chart */}
                    <PaymentMethodDonutChart
                        title="Payment Methods"
                        data={shareData}
                        centerLine1={`${shareData.filter((d) => d.value > 0).length} Methods`}
                        centerLine2="Active"
                    />
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={handleAddClick}>+ Add Payment Method</Button>
                    </div>
                    <DataTable
                        columns={paymentMethodColumns}
                        data={filteredData}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        pageSize={10}
                    />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Payment Methods"
                fields={paymentMethodFormFields}
                onSubmit={handleSubmit}
                defaultValues={editingItem || {}}
            />
        </div>
    )
}