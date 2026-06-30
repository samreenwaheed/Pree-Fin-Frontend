import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import DonutChartBottomLegend from '../../components/charts/DonutChartBottomLegend'
import StackedBarChartWidget from '../../components/charts/StackedBarChartWidget'

import {
    expenseLogColumns,
    expenseLogFormFields,
    getExpenseLogKpis,
    expenseTypeSplitData,
    expenseMonthlyTrend,
    expenseCategoryFilterOptions,
    expenseStatusFilterOptions,
} from '../../modules/expenseLog.config'

const mockExpenses = [
    {
        date: '2026-06-02', amount: 3000, category: 'Business', settlement: 'Cash',
        paymentMethod: 'Cash', orderName: '', vendorName: '', employeeName: '',
        personalExpenseType: '', businessExpenseType: 'Office Supplies', familyMemberName: ''
    },
    {
        date: '2026-06-04', amount: 1500, category: 'Family', settlement: 'Credit',
        paymentMethod: 'Card', orderName: '', vendorName: '', employeeName: '',
        personalExpenseType: '', businessExpenseType: '', familyMemberName: 'Ahmed'
    },
    {
        date: '2026-06-06', amount: 500, category: 'Personal', settlement: 'Cash',
        paymentMethod: 'Cash', orderName: '', vendorName: '', employeeName: '',
        personalExpenseType: 'Entertainment', businessExpenseType: '', familyMemberName: ''
    },
]

export default function ExpenseLog() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockExpenses)
    const [view, setView] = useState('dashboard')

    const kpis = getExpenseLogKpis(data)

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Expense added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Expense Log</h1>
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
                            placeholder="Search by Courses Id"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {expenseCategoryFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {expenseStatusFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Payment</Button>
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
                        <DonutChartBottomLegend
                            data={expenseTypeSplitData}
                            title="Expense Type Split"
                        />
                        <StackedBarChartWidget
                            data={expenseMonthlyTrend}
                            title="Expense Log - Monthly Trend"
                            bars={[
                                { dataKey: 'business', name: 'Business', color: '#E91E8C', top: false },
                                { dataKey: 'family', name: 'Family', color: '#F5A623', top: false },
                                { dataKey: 'personal', name: 'Personal', color: '#1A237E', top: true },
                            ]}
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Expense</Button>
                    </div>
                    <DataTable columns={expenseLogColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Expense Logs"
                fields={expenseLogFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}