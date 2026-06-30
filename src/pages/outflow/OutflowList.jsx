import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import DonutChartLabeled from '../../components/charts/DonutChartLabeled'
import DonutChartCenterLabel from '../../components/charts/DonutChartCenterLabel'
import QuadLineChartWidget from '../../components/charts/QuadLineChartWidget'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getOutflows, createOutflow } from '../../services/outflow.service'
import {
    outflowColumns, outflowFormFields, getOutflowKpis,
    outflowByCategoryData, outflowByTypeData, outflowInputTrend,
    outflowCategoryFilterOptions, outflowSettlementFilterOptions,
} from '../../modules/outflow.config'

export default function OutflowList() {
    const [isOpen, setIsOpen] = useState(false)
    const [view, setView] = useState('dashboard')
    const queryClient = useQueryClient()

    const { data = [], isLoading } = useQuery({
        queryKey: ['outflows'],
        queryFn: getOutflows,
    })

    const { mutate: handleAdd } = useMutation({
        mutationFn: createOutflow,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['outflows'] })
            toast.success('Outflow added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })

    if (isLoading) return <div className="p-4 text-textmain/60">Loading...</div>

    const kpis = getOutflowKpis(data)

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Outflow Log</h1>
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
                            placeholder="Search by Date"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {outflowCategoryFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {outflowSettlementFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Entry</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DonutChartLabeled data={outflowByCategoryData} title="Outflow by Category" />
                        <DonutChartCenterLabel
                            data={outflowByTypeData}
                            title="Outflow by Type"
                            centerText="TYPE"
                        />
                    </div>

                    <QuadLineChartWidget data={outflowInputTrend} title="Outflow Input" />
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Entry</Button>
                    </div>
                    <DataTable columns={outflowColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Outflow Input Form"
                fields={outflowFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}