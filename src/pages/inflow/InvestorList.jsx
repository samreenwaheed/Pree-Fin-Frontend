import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import LineAreaChartWidget from '../../components/charts/LineAreaChartWidget'
import DonutChartWidget from '../../components/charts/DonutChartWidget'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getInvestors, createInvestor } from '../../services/investor.service'
import {
    investorColumns, investorFormFields, getInvestorKpis,
    investorGrowthTrend, investmentByTypeData, investorStatusData,
} from '../../modules/investor.config'

export default function InvestorList() {
    const [isOpen, setIsOpen] = useState(false)
    const [view, setView] = useState('dashboard')
    const queryClient = useQueryClient()

    // ← useQuery ANDAR hona chahiye component ke
    const { data = [], isLoading } = useQuery({
        queryKey: ['investors'],
        queryFn: getInvestors,
    })

    const { mutate: handleAdd } = useMutation({
        mutationFn: createInvestor,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['investors'] })
            toast.success('Investor added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })

    // ← if (isLoading) bhi ANDAR hona chahiye
    if (isLoading) return <div className="p-4 text-textmain/60">Loading...</div>

    const kpis = getInvestorKpis(data)

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Investor Management</h1>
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
                            placeholder="Search by Investor Id"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>Status</option>
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Investor</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />
                        ))}
                    </div>

                    <LineAreaChartWidget
                        data={investorGrowthTrend}
                        dataKey="count"
                        title="Investor Growth Trend"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DonutChartWidget data={investmentByTypeData} title="Investment By Type" />
                        <DonutChartWidget data={investorStatusData} title="Investor Status" />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Investor</Button>
                    </div>
                    <DataTable columns={investorColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Investor"
                fields={investorFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}