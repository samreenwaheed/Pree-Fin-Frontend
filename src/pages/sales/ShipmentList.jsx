import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import DonutChartShipment from '../../components/charts/DonutChartShipment'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getShipments, createShipment } from '../../services/shipment.service'
import {
    shipmentColumns,
    shipmentFormFields,
    getShipmentKpis,
    shipmentStatusData,
} from '../../modules/shipment.config'

const mockShipments = [
    {
        shipmentDate: '2026-06-01', orderName: 'ORD-001',
        vendorName: 'Zain Traders', amount: 5000, status: 'Delivered'
    },
    {
        shipmentDate: '2026-06-03', orderName: 'ORD-002',
        vendorName: 'Bilal Hardware', amount: 3000, status: 'Pending'
    },
    {
        shipmentDate: '2026-06-05', orderName: 'ORD-003',
        vendorName: 'Ali Logistics', amount: 7000, status: 'In Transit'
    },
]

export default function ShipmentList() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['shipment'],
        queryFn: getShipments,
    })
    if (isLoading) return <div className="p-4">Loading...</div>

    const [view, setView] = useState('dashboard')

    const kpis = getShipmentKpis(data)

    const { mutate: handleAdd } = useMutation({
        mutationFn: createShipment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['shipment'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Shipment Management</h1>
                <Button
                    variant="secondary"
                    onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}
                >
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    {/* Search bar only — no filter dropdown in Figma */}
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input
                            placeholder="Search by  Shipment Date"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <Button onClick={() => setIsOpen(true)}>+ Add Shipment</Button>
                    </div>

                    {/* KPI Cards — counts, gold color */}
                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <div key={kpi.label} className="bg-surface border border-border rounded p-4">
                                <p className="text-xs text-textmain/60 uppercase tracking-wide mb-2">
                                    {kpi.label}
                                </p>
                                <p className="text-4xl font-bold text-accent">
                                    {kpi.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Chart — full width */}
                    <DonutChartShipment
                        data={shipmentStatusData}
                        title="Shipment Ststus Distribution"
                        centerLine1="5"
                        centerLine2="Methods Active"
                    />
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Shipment</Button>
                    </div>
                    <DataTable columns={shipmentColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Shipment"
                fields={shipmentFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}