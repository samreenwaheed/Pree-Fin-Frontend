import { useQuery } from '@tanstack/react-query'
import DataTable from '../../components/tables/DataTable'
import { getInflows } from '../../services/inflows.service'

const columns = [
    { accessorKey: 'date', header: 'Date' },
    { accessorKey: 'inflowType', header: 'Type' },
    { accessorKey: 'entity', header: 'Entity' },
    { accessorKey: 'amount', header: 'Amount (PKR)' },
    { accessorKey: 'paymentMethod', header: 'Payment Method' },
    { accessorKey: 'status', header: 'Status' },
]

export default function InflowLog() {
    const { data = [], isLoading } = useQuery({
        queryKey: ['inflow-logs'],
        queryFn: getInflows,
    })

    if (isLoading) return <div className="p-4 text-textmain/60">Loading...</div>

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-medium text-textmain">Inflow Log</h1>
            <DataTable columns={columns} data={data} />
        </div>
    )
}