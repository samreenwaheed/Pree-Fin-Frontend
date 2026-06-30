import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICardSub from '../../components/charts/KPICard'
import DonutChartSideLegend from '../../components/charts/DonutChartSideLegend'
import GroupedBarChartWidget from '../../components/charts/GroupedBarChartWidget'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPayments, createPayment } from '../../services/paymentLog.service'
import {
    paymentLogColumns,
    paymentLogFormFields,
    getPaymentLogKpis,
    transactionShareByMethod,
    methodVolumeMonthly,
    paymentMethodFilterOptions,
} from '../../modules/paymentLog.config'

const mockPayments = [
    { date: '2026-06-04', amount: 30000, paymentMethod: 'Card', vendorName: 'Zain Traders', orderName: 'ORD-1001' },
    { date: '2026-06-06', amount: 20000, paymentMethod: 'Bank', vendorName: 'Bilal Hardware', orderName: 'ORD-1002' },
]

export default function PaymentLog() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['paymentLog'],
        queryFn: getPayments,
    })
    if (isLoading) return <div className="p-4">Loading...</div>
    const [view, setView] = useState('dashboard')
    const kpis = getPaymentLogKpis(data)

    const { mutate: handleAdd } = useMutation({
        mutationFn: createPayment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['paymentLog'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Payment Log</h1>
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
                            placeholder="Search by Date"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {paymentMethodFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Payment</Button>
                    </div>

                    {/* KPI Cards */}
                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <KPICardSub
                                key={kpi.label}
                                label={kpi.label}
                                value={kpi.value}
                                sub={kpi.sub}
                            />
                        ))}
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DonutChartSideLegend
                            data={transactionShareByMethod}
                            title="Transaction Shared by Methods"
                            centerLine1="5 Methods"
                            centerLine2="Active"
                        />
                        <GroupedBarChartWidget
                            data={methodVolumeMonthly}
                            title="Method Volume - Monthly"
                            bars={[
                                { dataKey: 'card', name: 'Card', color: '#6F2DA8' },
                                { dataKey: 'bank', name: 'Bank', color: '#1DBFA3' },
                                { dataKey: 'cheque', name: 'Cheque', color: '#D4A937' },
                            ]}
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Payment</Button>
                    </div>
                    <DataTable columns={paymentLogColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Payment Logs"
                fields={paymentLogFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}