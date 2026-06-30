import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import DonutChartPersonal from '../../components/charts/DonutChartPersonal'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPersonalExpenses, createPersonalExpense } from '../../services/personalExpense.service'
import {
    personalExpenseColumns,
    personalExpenseFormFields,
    getPersonalExpenseKpis,
    personalExpenseBreakdown,
    personalExpenseTypeFilterOptions,
} from '../../modules/personalExpense.config'

const mockPersonalExpenses = [
    {
        personalExpenseType: 'Education', totalExpense: 4000,
        description: 'Course fee', date: '2026-06-01'
    },
    {
        personalExpenseType: 'Medical', totalExpense: 2000,
        description: 'Doctor visit', date: '2026-06-03'
    },
    {
        personalExpenseType: 'Grocery', totalExpense: 1500,
        description: 'Monthly grocery', date: '2026-06-05'
    },
    {
        personalExpenseType: 'Fuel', totalExpense: 1000,
        description: 'Petrol', date: '2026-06-07'
    },
    {
        personalExpenseType: 'Mobile Bill', totalExpense: 1500,
        description: 'Jazz monthly', date: '2026-06-09'
    },
]

export default function PersonalExpenseList() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['personalExpense'],
        queryFn: getPersonalExpenses,
    })
    if (isLoading) return <div className="p-4">Loading...</div>
    const [view, setView] = useState('dashboard')

    const kpis = getPersonalExpenseKpis(data)

    const { mutate: handleAdd } = useMutation({
        mutationFn: createPersonalExpense,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['personalExpense'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Personal Expenses</h1>
                <Button
                    variant="secondary"
                    onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}
                >
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    {/* Search + Filter */}
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input
                            placeholder="Search by Courses Id"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <div className="flex flex-col text-[10px] text-textmain/50 -mb-1">
                            Personal Expense Types
                        </div>
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {personalExpenseTypeFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Personal Exp.</Button>
                    </div>

                    {/* KPI Cards — 3 cards, Highest/Lowest have sub-text */}
                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <div key={kpi.label} className="bg-surface border border-border rounded p-4">
                                <p className="text-xs text-textmain/60 uppercase tracking-wide mb-2">
                                    {kpi.label}
                                </p>
                                <p className="text-2xl font-semibold text-accent">
                                    PKR {Number(kpi.value).toLocaleString()}
                                </p>
                                {kpi.sub && (
                                    <p className="text-xs text-textmain/50 mt-1">{kpi.sub}</p>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Chart — full width */}
                    <DonutChartPersonal
                        data={personalExpenseBreakdown}
                        title="Personal Expense Breakdown"
                        centerText="Personal"
                    />
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Personal Expense</Button>
                    </div>
                    <DataTable columns={personalExpenseColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add PERSONAL Expenses"
                fields={personalExpenseFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}