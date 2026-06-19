import DataTable from '../../components/tables/DataTable'

const mockPaymentLog = [
    { date: '2026-06-04', payeeType: 'Vendor', payeeName: 'Zain Traders', amount: 45000, paymentMethod: 'Bank Transfer', status: 'paid' },
    { date: '2026-06-08', payeeType: 'Investor', payeeName: 'Sara Ahmed', amount: 20000, paymentMethod: 'Cash', status: 'paid' },
    { date: '2026-06-11', payeeType: 'Lender', payeeName: 'Ali Bank', amount: 60000, paymentMethod: 'Bank Transfer', status: 'pending' },
]

const columns = [
    { accessorKey: 'date', header: 'Date' },
    { accessorKey: 'payeeType', header: 'Paid To' },
    { accessorKey: 'payeeName', header: 'Payee Name' },
    { accessorKey: 'amount', header: 'Amount (PKR)' },
    { accessorKey: 'paymentMethod', header: 'Payment Method' },
    { accessorKey: 'status', header: 'Status' },
]

export default function PaymentLog() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-medium text-textmain">Payment Log</h1>
            <DataTable columns={columns} data={mockPaymentLog} />
        </div>
    )
}