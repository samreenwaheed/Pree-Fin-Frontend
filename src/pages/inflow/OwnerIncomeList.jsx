import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import DonutChartCentered from '../../components/charts/DonutChartCentered'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getOwnerIncomes, createOwnerIncome } from '../../services/ownerIncome.service'
import {
    ownerIncomeColumns, ownerIncomeFormFields, getOwnerIncomeKpis,
    incomeByTypeData, ownerKeptVsBusinessData,
} from '../../modules/ownerIncome.config'

export default function OwnerIncomeList() {
    const [isOpen, setIsOpen] = useState(false)
    const [view, setView] = useState('dashboard')
    const queryClient = useQueryClient()

    const { data = [], isLoading } = useQuery({
        queryKey: ['ownerincome'],
        queryFn: getOwnerIncomes,
    })

    const { mutate: handleAdd } = useMutation({
        mutationFn: createOwnerIncome,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['ownerincome'] })
            toast.success('Owner Income added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })

    if (isLoading) return <div className="p-4 text-textmain/60">Loading...</div>

    const kpis = getOwnerIncomeKpis(data)
    const totalIncome = kpis[0].value

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Owner Income Management</h1>
                <Button
                    variant="secondary"
                    onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}
                >
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input
                            placeholder="Search by Income Id"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>Income Types</option>
                        </select>
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>Status</option>
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Income</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />
                        ))}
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