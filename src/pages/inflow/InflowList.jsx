import { useState } from 'react'
import toast from 'react-hot-toast'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import DonutChartWidget from '../../components/charts/DonutChartWidget'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { inflowFormFields, getInflowKpis, getInflowTypeChartData } from '../../modules/inflow.config'
import { getInflows, createInflow } from '../../services/inflows.service'

const columns = [
    { accessorKey: 'date', header: 'Date' },
    { accessorKey: 'inflowType', header: 'Type' },
    { accessorKey: 'amount', header: 'Amount (PKR)' },
    { accessorKey: 'paymentMethod', header: 'Payment Method' },
]

export default function InflowList() {
    const [isOpen, setIsOpen] = useState(false)
    const [view, setView] = useState('dashboard')
    const queryClient = useQueryClient()

    const { data = [], isLoading } = useQuery({
        queryKey: ['inflows'],
        queryFn: getInflows,
    })

    const { mutate: handleAdd, isPending } = useMutation({
        mutationFn: createInflow,
        onSuccess: (responseData) => {
            console.log('Saved successfully:', responseData)
            queryClient.invalidateQueries({ queryKey: ['inflows'] })
            toast.success('Inflow added successfully')
            setIsOpen(false)
        },
        onError: (err) => {
            console.error('Save error:', err)
            toast.error(err.response?.data?.message || 'Error adding inflow')
        },
    })
    if (isLoading) return <div className="p-4 text-textmain/60">Loading...</div>

    const kpis = getInflowKpis(data)
    const chartData = getInflowTypeChartData(data)
    const barData = data.reduce((acc, r) => {
        const type = (r.inflowType || r.sourceType || 'Unknown').trim()
        const existing = acc.find((item) => item.name === type)
        if (existing) {
            existing.amount += Number(r.amount || 0)
        } else {
            acc.push({ name: type, amount: Number(r.amount || 0) })
        }
        return acc
    }, [])

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Inflow Log</h1>
                <Button variant="secondary" onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}>
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input placeholder="Search by Inflow Id" className="border border-border rounded px-3 py-2 text-sm flex-1" />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>All Inflow Type</option>
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Inflow</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-surface border border-border rounded p-4">
                            <p className="text-sm font-medium text-textmain mb-3">Inflow Type by Amount (PKR)</p>
                            <ResponsiveContainer width="100%" height={260}>
                                <BarChart data={barData}>
                                    <XAxis dataKey="name" fontSize={12} />
                                    <YAxis fontSize={12} />
                                    <Tooltip />
                                    <Bar dataKey="amount" fill="#2D1B69" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <DonutChartWidget data={chartData} title="Inflow Types" />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Inflow</Button>
                    </div>
                    <DataTable columns={columns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Inflow"
                fields={inflowFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}