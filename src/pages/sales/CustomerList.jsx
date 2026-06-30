import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import GroupedVerticalBarChart from '../../components/charts/GroupedVerticalBarChart'
import DonutChartCompany from '../../components/charts/DonutChartCompany'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getCustomers, createCustomer } from '../../services/customer.service'
import {
    customerColumns,
    customerFormFields,
    getCustomerKpis,
    customerProfitVsExpense,
    companyBreakdownData,
    companyNameFilterOptions,
    customerStatusFilterOptions,
} from '../../modules/customer.config'

const mockCustomers = [
    {
        customerName: 'Ali Raza', companyName: 'Brite Store', totalOrders: 10,
        totalRevenue: 20000, totalExpense: 12000, totalProfit: 8000,
        address: 'Lahore', phoneNo: '03001234567', status: 'Active'
    },
    {
        customerName: 'Sara Khan', companyName: 'Noor Collection', totalOrders: 7,
        totalRevenue: 15000, totalExpense: 9000, totalProfit: 6000,
        address: 'Karachi', phoneNo: '03211234567', status: 'Active'
    },
]

export default function CustomerList() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['customer'],
        queryFn: getCustomers,
    })
    if (isLoading) return <div className="p-4">Loading...</div>
    const [view, setView] = useState('dashboard')

    const kpis = getCustomerKpis(data)


    const { mutate: handleAdd } = useMutation({
        mutationFn: createCustomer,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['customer'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })
    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Customer Management</h1>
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
                            placeholder="Search by Customer Name"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {companyNameFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {customerStatusFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Customer</Button>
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
                        <GroupedVerticalBarChart
                            data={customerProfitVsExpense}
                            title="Profit vs Expenses"
                            xKey="customer"
                            bars={[
                                { dataKey: 'expense', name: 'Expense', color: '#3D2BB5' },
                                { dataKey: 'profit', name: 'Profit', color: '#D4A937' },
                            ]}
                        />
                        <DonutChartCompany
                            data={companyBreakdownData}
                            title="Company"
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Customer</Button>
                    </div>
                    <DataTable columns={customerColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Customers"
                fields={customerFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}