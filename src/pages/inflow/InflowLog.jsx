import DataTable from '../../components/tables/DataTable'

const mockLog = [
    { date: '2026-06-01', inflowType: 'Course Fee', entity: 'Ali Khan', amount: 50000, paymentMethod: 'Cash', status: 'paid' },
    { date: '2026-06-03', inflowType: 'Investor', entity: 'Sara Ahmed', amount: 200000, paymentMethod: 'Bank Transfer', status: 'paid' },
    { date: '2026-06-05', inflowType: 'Order Revenue', entity: 'Zain Traders', amount: 75000, paymentMethod: 'Card', status: 'pending' },
]

const columns = [
    { accessorKey: 'date', header: 'Date' },
    { accessorKey: 'inflowType', header: 'Type' },
    { accessorKey: 'entity', header: 'Entity' },
    { accessorKey: 'amount', header: 'Amount (PKR)' },
    { accessorKey: 'paymentMethod', header: 'Payment Method' },
    { accessorKey: 'status', header: 'Status' },
]

export default function InflowLog() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-medium text-textmain">Inflow Log</h1>
            <DataTable columns={columns} data={mockLog} />
        </div>
    )
}