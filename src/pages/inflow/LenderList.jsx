import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import LineDownChartWidget from '../../components/charts/LineDownChartWidget'
import DonutChartWidget from '../../components/charts/DonutChartWidget'
import {
    lenderColumns, lenderFormFields, getLenderKpis,
    loanBalanceOverTime, loanBreakdownByType,
} from '../../modules/lender.config'

const mockLenders = [
    { lenderId: 'LEN-001', name: 'Ahmed Loan', loanAmount: 100000, addedToBusiness: 'Yes', businessAmount: 100000, remainingAmount: 0 },
    { lenderId: 'LEN-002', name: 'Family Support', loanAmount: 50000, addedToBusiness: 'No', businessAmount: 0, remainingAmount: 0 },
]

export default function LenderList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockLenders)
    const [view, setView] = useState('dashboard')

    const kpis = getLenderKpis(data)

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Lender added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Lender Management</h1>
                <Button variant="secondary" onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}>
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input placeholder="Search by Lendor Id" className="border border-border rounded px-3 py-2 text-sm flex-1" />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>Status</option>
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Lender</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />)}
                    </div>

                    <LineDownChartWidget data={loanBalanceOverTime} dataKey="balance" title="Loan Balance Over Time" />

                    <DonutChartWidget data={loanBreakdownByType} title="Loan Breakdown by Type" />
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Lender</Button>
                    </div>
                    <DataTable columns={lenderColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Lendor"
                fields={lenderFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}