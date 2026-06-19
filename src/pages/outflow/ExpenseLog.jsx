import DataTable from '../../components/tables/DataTable'

const mockExpenseLog = [
    { date: '2026-06-02', category: 'Salaries', amount: 300000, paymentMethod: 'Bank Transfer', status: 'paid' },
    { date: '2026-06-05', category: 'Rent', amount: 80000, paymentMethod: 'Cash', status: 'paid' },
    { date: '2026-06-10', category: 'Marketing', amount: 45000, paymentMethod: 'Card', status: 'pending' },
]

const columns = [
    { accessorKey: 'date', header: 'Date' },
    { accessorKey: 'category', header: 'Category' },
    { accessorKey: 'amount', header: 'Amount (PKR)' },
    { accessorKey: 'paymentMethod', header: 'Payment Method' },
    { accessorKey: 'status', header: 'Status' },
]

export default function ExpenseLog() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-medium text-textmain">Expense Log</h1>
            <DataTable columns={columns} data={mockExpenseLog} />
        </div>
    )
}