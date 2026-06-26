import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import DualAreaLineChart from '../../components/charts/DualAreaLineChart'
import DonutChartSliceLabels from '../../components/charts/DonutChartSliceLabels'
import {
    vendorColumns,
    vendorFormFields,
    getVendorKpis,
    vendorPaymentTrends,
    vendorBalanceBreakdown,
    serviceTypeFilterOptions,
} from '../../modules/vendor.config'

const mockVendors = [
    {
        vendorName: 'Zain Traders', orderName: 'ORD-001', serviceType: 'Raw Material',
        openingPayableBalance: 1000, totalPayable: 5000, totalPaid: 3000,
        remainingBalance: 2000, address: 'Lahore', contact: '03001234567'
    },
    {
        vendorName: 'Bilal Hardware', orderName: 'ORD-002', serviceType: 'Packaging',
        openingPayableBalance: 500, totalPayable: 3000, totalPaid: 2000,
        remainingBalance: 1000, address: 'Karachi', contact: '03211234567'
    },
]

export default function VendorList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockVendors)
    const [view, setView] = useState('dashboard')

    const kpis = getVendorKpis(data)
    const totalPayable = kpis[0].value

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Vendor added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Vendor Management</h1>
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
                            placeholder="Search by Vendor Name"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {serviceTypeFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Order</Button>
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
                        <DualAreaLineChart
                            data={vendorPaymentTrends}
                            title="Vendor Payment Trends Over 6 Months"
                            lines={[
                                {
                                    dataKey: 'payables',
                                    name: 'Vendor Payables',
                                    stroke: '#E74C3C',
                                    fill: '#E74C3C',
                                    fillOpacity: 0.2,
                                },
                                {
                                    dataKey: 'paids',
                                    name: 'Vendor Paids',
                                    stroke: '#F1948A',
                                    fill: '#F1948A',
                                    fillOpacity: 0.15,
                                },
                            ]}
                        />
                        <DonutChartSliceLabels
                            data={vendorBalanceBreakdown}
                            title="Vendor Balance Breakdown"
                            centerLine1="Total Amount Payable"
                            centerLine2={`PKR ${totalPayable.toLocaleString()}`}
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Vendor</Button>
                    </div>
                    <DataTable columns={vendorColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Vendors"
                fields={vendorFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}