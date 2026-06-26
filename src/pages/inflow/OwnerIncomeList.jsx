import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import DonutChartCentered from '../../components/charts/DonutChartCentered'
import {
    ownerIncomeColumns, ownerIncomeFormFields, getOwnerIncomeKpis,
    incomeByTypeData, ownerKeptVsBusinessData,
} from '../../modules/ownerIncome.config'

const mockOwnerIncome = [
    { incomeId: 'INC-001', incomeType: 'Stock Profit', sourceName: 'PSX Trading', date: '2026-06-05', amount: 45000, addedToBusiness: 'No', ownerKeptAmount: 45000, businessAmount: 0 },
    { incomeId: 'INC-002', incomeType: 'Owner Savings', sourceName: 'Personal Cash', date: '2026-06-06', amount: 80000, addedToBusiness: 'Yes', ownerKeptAmount: 0, businessAmount: 80000 },
]

export default function OwnerIncomeList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockOwnerIncome)
    const [view, setView] = useState('dashboard')

    const kpis = getOwnerIncomeKpis(data)
    const totalIncome = kpis[0].value

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Owner Income added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Owner Income Management</h1>
                <Button variant="secondary" onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}>
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input placeholder="Search by Income Id" className="border border-border rounded px-3 py-2 text-sm flex-1" />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>Income Types</option>
                        </select>
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>Status</option>
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Course</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />)}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DonutChartCentered
                            data={incomeByTypeData}
                            title="Income By Type"
                            centerLine1={`PKR ${totalIncome.toLocaleString()}`}
                        />
                        <DonutChartCentered
                            data={ownerKeptVsBusinessData}
                            title="Owner Kept vs Business Amount"
                            centerLine1="100%"
                            centerLine2="ALLOCATED"
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Income</Button>
                    </div>
                    <DataTable columns={ownerIncomeColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Owner Income"
                fields={ownerIncomeFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}