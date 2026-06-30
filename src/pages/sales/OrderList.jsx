import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import HorizontalBarChartWidget from '../../components/charts/HorizontalBarChartWidget'
import DonutChartGridLegend from '../../components/charts/DonutChartGridLegend'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getOrders, createOrder } from '../../services/order.service'
import {
    orderColumns,
    getOrderFormFields,
    getOrderKpis,
    orderProfitVsExpense,
    inflowByTypesData,
    orderStatusFilterOptions,
} from '../../modules/order.config'

const mockOrders = [
    {
        orderName: 'ORD-01', customerName: 'Zain Traders', date: '2026-06-01',
        quantity: 5, revenue: 10000, discount: 500, expense: 6000, profit: 4000, status: 'Completed'
    },
    {
        orderName: 'ORD-02', customerName: 'Bilal Hardware', date: '2026-06-03',
        quantity: 3, revenue: 7500, discount: 200, expense: 4000, profit: 3500, status: 'Pending'
    },
]

export default function OrderList() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['order'],
        queryFn: getOrders,
    })
    if (isLoading) return <div className="p-4">Loading...</div>
    const [view, setView] = useState('dashboard')

    const kpis = getOrderKpis(data)
    const formFields = getOrderFormFields()


    const { mutate: handleAdd } = useMutation({
        mutationFn: createOrder,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['order'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })
    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Order Management</h1>
                <Button
                    variant="secondary"
                    onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}
                >
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    {/* Search + Filter bar */}
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input
                            placeholder="Search by Order Name"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {orderStatusFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Order</Button>
                    </div>

                    {/* KPI Cards */}
                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <div key={kpi.label} className="bg-surface border border-border rounded p-4">
                                <p className="text-xs text-textmain/60 uppercase tracking-wide mb-2">
                                    {kpi.label}
                                </p>
                                <p className="text-2xl font-semibold text-accent">
                                    PKR {Number(kpi.value).toLocaleString()}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <HorizontalBarChartWidget
                            data={orderProfitVsExpense}
                            title="Profit vs Expenses"
                            bars={[
                                { dataKey: 'expense', name: 'Expense', color: '#3D2BB5' },
                                { dataKey: 'profit', name: 'Profit', color: '#D4A937' },
                            ]}
                        />
                        <DonutChartGridLegend
                            data={inflowByTypesData}
                            title="Inflow by Types"
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Order</Button>
                    </div>
                    <DataTable columns={orderColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Orders"
                fields={formFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}