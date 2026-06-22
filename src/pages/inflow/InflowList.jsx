import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import DonutChartWidget from '../../components/charts/DonutChartWidget'
import { inflowFormFields, getInflowKpis, getInflowTypeChartData } from '../../modules/inflow.config'

const mockInflows = [
    { date: '2026-06-01', inflowType: 'Course Fee', amount: 50000, businessAmount: 30000, ownerKeptAmount: 20000, paymentMethod: 'Cash' },
    { date: '2026-06-03', inflowType: 'Investor', amount: 200000, businessAmount: 150000, ownerKeptAmount: 50000, paymentMethod: 'Bank Transfer' },
    { date: '2026-06-05', inflowType: 'Order Revenue', amount: 75000, businessAmount: 60000, ownerKeptAmount: 15000, paymentMethod: 'Card' },
    { date: '2026-06-07', inflowType: 'Lender', amount: 100000, businessAmount: 80000, ownerKeptAmount: 20000, paymentMethod: 'Bank Transfer' },
    { date: '2026-06-09', inflowType: 'Owner Income', amount: 45000, businessAmount: 0, ownerKeptAmount: 45000, paymentMethod: 'Cash' },

]

const columns = [
    { accessorKey: 'date', header: 'Date' },
    { accessorKey: 'inflowType', header: 'Type' },
    { accessorKey: 'amount', header: 'Amount (PKR)' },
    { accessorKey: 'paymentMethod', header: 'Payment Method' },
]

export default function InflowList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockInflows)
    const [view, setView] = useState('dashboard')

    const kpis = getInflowKpis(data)
    const chartData = getInflowTypeChartData(data)

    const barData = data.map((r) => ({ name: r.inflowType, amount: r.amount }))

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Inflow added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Inflow Log</h1>
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}>
                        {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                    </Button>
                </div>
            </div>

            {view === 'dashboard' ? (
                <>
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input placeholder="Search by Inflow Id" className="border border-border rounded px-3 py-2 text-sm flex-1" />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>All Inflow Type</option>
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Inflow</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-surface border border-border rounded p-4">
                            <p className="text-sm font-medium text-textmain mb-3">Inflow Type by Amount (PKR)</p>
                            <ResponsiveContainer width="100%" height={260}>
                                <BarChart data={barData}>
                                    <XAxis dataKey="name" fontSize={12} />
                                    <YAxis fontSize={12} />
                                    <Tooltip />
                                    <Bar dataKey="amount" fill="#2D1B69" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <DonutChartWidget data={chartData} title="Inflow Types" />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Inflow</Button>
                    </div>
                    <DataTable columns={columns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Inflow"
                fields={inflowFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}