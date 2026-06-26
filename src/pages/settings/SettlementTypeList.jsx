import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import {
    settlementTypeColumns,
    settlementTypeFormFields,
} from '../../modules/settlementType.config'

const mockSettlementTypes = [
    {
        settlementType: 'Credit',
        description: 'Expense recorded but not paid yet',
        applicableTo: 'Expense only',
    },
    {
        settlementType: 'Paid Now',
        description: 'Expense recorded and paid immediately',
        applicableTo: 'Expense only',
    },
    {
        settlementType: 'Partial Paid',
        description: 'Some amount paid, remaining on credit',
        applicableTo: 'Expense only',
    },
    {
        settlementType: 'Advance Paid',
        description: 'Payment made before final bill',
        applicableTo: 'Expense only',
    },
    {
        settlementType: 'Adjusted',
        description: 'Expense adjusted against previous balance',
        applicableTo: 'Expense only',
    },
]

export default function SettlementTypeList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockSettlementTypes)

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Settlement added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            {/* Header */}
            <h1 className="text-xl font-medium text-textmain">Settlement Management</h1>

            {/* Search bar */}
            <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                <input
                    placeholder="Search by  Settlement Type"
                    className="border border-border rounded px-3 py-2 text-sm flex-1"
                />
                <Button onClick={() => setIsOpen(true)}>+ Add Settlement</Button>
            </div>

            {/* Table */}
            <div className="bg-surface border border-border rounded overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-100 border-b border-border">
                            {settlementTypeColumns.map((col) => (
                                <th
                                    key={col.accessorKey}
                                    className="text-left px-6 py-4 text-xs font-semibold text-textmain uppercase tracking-wide"
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, idx) => (
                            <tr
                                key={idx}
                                className="border-b border-border last:border-0 hover:bg-bgapp/50"
                            >
                                <td className="px-6 py-5 font-medium text-textmain">
                                    {row.settlementType}
                                </td>
                                <td className="px-6 py-5 text-textmain/70">
                                    {row.description}
                                </td>
                                <td className="px-6 py-5 text-textmain/70">
                                    {row.applicableTo}
                                </td>
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr>
                                <td colSpan={3} className="px-6 py-8 text-center text-textmain/40">
                                    No settlement types found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Settlement"
                fields={settlementTypeFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}