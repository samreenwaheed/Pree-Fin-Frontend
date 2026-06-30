import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import DonutChartTwoCol from '../../components/charts/DonutChartTwoCol'
import DonutChartMemberSlice from '../../components/charts/DonutChartMemberSlice'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getFamilyExpenses, createFamilyExpense } from '../../services/familyExpense.service'
import {
    familyExpenseColumns,
    familyExpenseFormFields,
    getFamilyExpenseKpis,
    familyExpenseTypeData,
    familyByCategoryData,
} from '../../modules/familyExpense.config'

const mockFamilyExpenses = [
    {
        familyMemberName: 'Ahmad', totalExpense: 12000,
        contact: '03001234567', date: '2026-06-01', notes: 'Monthly expenses'
    },
    {
        familyMemberName: 'Mother', totalExpense: 8000,
        contact: '03211234567', date: '2026-06-03', notes: 'Medical + groceries'
    },
    {
        familyMemberName: 'Zara', totalExpense: 5000,
        contact: '03451234567', date: '2026-06-05', notes: 'School fees'
    },
    {
        familyMemberName: 'Fatima', totalExpense: 3000,
        contact: '03001234568', date: '2026-06-07', notes: 'Shopping'
    },
    {
        familyMemberName: 'Brother', totalExpense: 2000,
        contact: '03211234568', date: '2026-06-09', notes: 'Pocket money'
    },
]

export default function FamilyExpenseList() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['familyExpense'],
        queryFn: getFamilyExpenses,
    })
    if (isLoading) return <div className="p-4">Loading...</div>
    const [view, setView] = useState('dashboard')

    const kpis = getFamilyExpenseKpis(data)

    const { mutate: handleAdd } = useMutation({
        mutationFn: createFamilyExpense,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['familyExpense'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Family Expenses</h1>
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
                            placeholder="Search by  Family Member Name"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <Button onClick={() => setIsOpen(true)}>+ Add Family Exp.</Button>
                    </div>

                    {/* KPI Cards — 3 cards */}
                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <div key={kpi.label} className="bg-surface border border-border rounded p-4">
                                <p className="text-xs text-textmain/60 uppercase tracking-wide mb-2">
                                    {kpi.label}
                                </p>
                                <p className={`text-2xl font-semibold ${kpi.label === 'Total Expenses' ? 'text-accent' : 'text-accent'
                                    }`}>
                                    {kpi.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* 2 Charts side by side */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DonutChartTwoCol
                            data={familyExpenseTypeData}
                            title="Family Expenses"
                            colors={[
                                '#8B0000', '#D4A937', '#1A237E',
                                '#9B59B6', '#00BCD4',
                            ]}
                        />
                        <DonutChartMemberSlice
                            data={familyByCategoryData}
                            title="Family by Category"
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Family Expense</Button>
                    </div>
                    <DataTable columns={familyExpenseColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add FAMILY Expenses"
                fields={familyExpenseFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}