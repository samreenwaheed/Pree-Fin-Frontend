import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import DonutChartLeftLegend from '../../components/charts/DonutChartLeftLegend'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getBusinessExpenses, createBusinessExpense } from '../../services/businessExpense.service'
import {
    businessExpenseColumns,
    businessExpenseFormFields,
    getBusinessExpenseKpis,
    businessExpenseTypeData,
} from '../../modules/businessExpense.config'

const mockBusinessExpenses = [
    {
        businessExpenseType: 'Marketing', totalExpense: 5000,
        description: 'Facebook ads and promotions'
    },
    {
        businessExpenseType: 'Office Rent', totalExpense: 3000,
        description: 'Monthly office rent'
    },
    {
        businessExpenseType: 'Utilities', totalExpense: 2000,
        description: 'Electricity and internet'
    },
]

export default function BusinessExpenseList() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['businessExpense'],
        queryFn: getBusinessExpenses,
    })
    if (isLoading) return <div className="p-4">Loading...</div>
    const [view, setView] = useState('dashboard')

    const kpis = getBusinessExpenseKpis(data)

    const { mutate: handleAdd } = useMutation({
        mutationFn: createBusinessExpense,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['businessExpense'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Business Expenses</h1>
                <Button
                    variant="secondary"
                    onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}
                >
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    {/* Search bar */}
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input
                            placeholder="Search by  Business Expense Type"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <Button onClick={() => setIsOpen(true)}>+ Add Shipment</Button>
                    </div>

                    {/* KPI Cards — 2 cards, gold values */}
                    <div className="grid grid-cols-2 gap-4">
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

                    {/* Chart — full width */}
                    <DonutChartLeftLegend
                        data={businessExpenseTypeData}
                        title="Business Expense Type"
                        centerLine1="5"
                        centerLine2="Methods"
                    />
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Business Expense</Button>
                    </div>
                    <DataTable columns={businessExpenseColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Business  Expenses"
                fields={businessExpenseFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}